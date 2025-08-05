import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { globalSearch } from '../api';
import type { SearchResult, SearchResultItem } from '../_types/components/GlobalSearchBar.types';
import { SearchIcon, UsersIcon, StoryIcon, ProductIcon } from './Icons';

const SearchResultCategory: React.FC<{
    title: string;
    items: SearchResultItem[];
    icon: React.ReactNode;
    onItemClick: () => void;
}> = ({ title, items, icon, onItemClick }) => {
    if (items.length === 0) return null;
    return (
        <div>
            <h4 className="text-xs font-bold text-cyan-400 tracking-widest uppercase px-4 pt-3 pb-2 flex items-center">
                {icon}
                <span className="ml-2">// {title}</span>
            </h4>
            <ul>
                {items.map(item => (
                    <li key={item.id}>
                        <Link
                            to={item.link}
                            onClick={onItemClick}
                            className="flex items-center px-4 py-2 text-white hover:bg-pink-500/20 transition-colors"
                        >
                            <div className="flex-grow">
                                <p className="text-sm">{item.title}</p>
                                <p className="text-xs text-gray-400">{item.description}</p>
                            </div>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
};

const GlobalSearchBar: React.FC = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isFocused, setIsFocused] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();

    const debounce = <F extends (...args: any[]) => any>(func: F, delay: number) => {
        let timeoutId: ReturnType<typeof setTimeout>;
        return (...args: Parameters<F>): void => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func(...args), delay);
        };
    };
    
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const debouncedSearch = useCallback(debounce(async (searchQuery: string) => {
        if (searchQuery.length > 1) {
            setIsLoading(true);
            const searchResults = await globalSearch(searchQuery);
            setResults(searchResults);
            setIsLoading(false);
        } else {
            setResults(null);
        }
    }, 300), []);

    useEffect(() => {
        debouncedSearch(query);
    }, [query, debouncedSearch]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setIsFocused(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const closeAndClear = () => {
        setQuery('');
        setResults(null);
        setIsFocused(false);
    };
    
    const handleItemClick = () => {
        closeAndClear();
    };

    const hasResults = results && (results.users.length > 0 || results.stories.length > 0 || results.products.length > 0);

    return (
        <div className="relative w-full" ref={searchRef}>
            <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                <input
                    type="text"
                    placeholder="Search anything..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    className="w-full bg-black/50 border border-cyan-500/30 rounded-lg py-2 pl-10 pr-4 text-white placeholder-gray-500 transition-all focus:border-cyan-400 focus:ring-0 focus:shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                />
                 {isLoading && <div className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 border-2 border-t-cyan-400 border-r-cyan-400 border-b-cyan-400/20 border-l-cyan-400/20 rounded-full animate-spin"></div>}
            </div>

            {isFocused && query && (
                <div className="absolute top-full mt-2 w-full bg-gray-900/80 backdrop-blur-xl border border-cyan-500/30 rounded-lg overflow-hidden shadow-2xl shadow-cyan-500/10 z-50">
                    {hasResults ? (
                        <div className="max-h-96 overflow-y-auto">
                            <SearchResultCategory title="Users" items={results!.users} icon={<UsersIcon className="h-4 w-4" />} onItemClick={handleItemClick} />
                            <SearchResultCategory title="Stories" items={results!.stories} icon={<StoryIcon className="h-4 w-4" />} onItemClick={handleItemClick} />
                            <SearchResultCategory title="Products" items={results!.products} icon={<ProductIcon className="h-4 w-4" />} onItemClick={handleItemClick} />
                        </div>
                    ) : (
                        !isLoading && <p className="p-4 text-center text-gray-400">No results found for "{query}"</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default GlobalSearchBar;
