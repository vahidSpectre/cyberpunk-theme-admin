import React, { useState, useEffect, useRef, useMemo } from 'react';
import Globe from 'react-globe.gl';
import { getUsers } from '../api';
import type { User } from '../_types/pages/UsersPage.types';
import type { UserLocation } from '../_types/pages/LocationsPage.types';
import PageHeader from '../components/PageHeader';

const LocationsPage: React.FC = () => {
    const [locations, setLocations] = useState<UserLocation[]>([]);
    const [loading, setLoading] = useState(true);
    const globeRef = useRef<any>(null);

    useEffect(() => {
        const processUsers = (users: User[]) => {
            const locationsMap: { [key: string]: UserLocation } = {};
            users.forEach(user => {
                if (user.location) {
                    const { city, country, lat, lng } = user.location;
                    const key = `${city}-${country}`;
                    if (!locationsMap[key]) {
                        locationsMap[key] = { city, country, lat, lng, userCount: 0 };
                    }
                    locationsMap[key].userCount++;
                }
            });
            setLocations(Object.values(locationsMap));
        };
        
        setLoading(true);
        getUsers()
            .then(users => {
                processUsers(users);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch user locations:", err);
                setLoading(false);
            });
    }, []);
    
    useEffect(() => {
        if (!loading && globeRef.current) {
            globeRef.current.controls().autoRotate = true;
            globeRef.current.controls().autoRotateSpeed = 0.2;
            globeRef.current.pointOfView({ lat: 20, lng: 0, altitude: 2.5 });
        }
    }, [loading]);

    const topLocations = useMemo(() => {
        return [...locations].sort((a, b) => b.userCount - a.userCount).slice(0, 5);
    }, [locations]);

    if (loading) {
        return (
            <div className="p-8 flex items-center justify-center h-full min-h-[calc(100vh-4rem)]">
                 <PageHeader title="Geodata Monitor" subtitle="Tracking active user concentrations across the globe." />
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-cyan-400 animate-pulse">[ TRACKING USER GEODATA... ]</h2>
                </div>
            </div>
        );
    }

    return (
        <div className="relative w-full h-[calc(100vh-4rem)] bg-black">
            <div className="absolute top-8 left-8 right-8 z-20">
                 <PageHeader title="Geodata Monitor" subtitle="Tracking active user concentrations across the globe." />
            </div>
            <div className="absolute inset-0 z-0 opacity-30" style={{ backgroundImage: 'radial-gradient(ellipse at center, rgba(6, 182, 212, 0.2), transparent 80%)' }}></div>
            
            <div className="absolute top-32 left-8 z-10 bg-black/70 backdrop-blur-md p-4 rounded-lg border border-cyan-500/30 w-72 max-h-[calc(100vh-12rem)] overflow-y-auto">
                <h3 className="text-lg font-orbitron text-cyan-300 mb-4 border-b border-cyan-500/20 pb-2">Top Active Zones</h3>
                <ul className="space-y-3">
                    {topLocations.map((loc, index) => (
                        <li key={loc.city} className="text-sm font-mono flex justify-between items-center transition-colors hover:bg-pink-500/10 p-1 rounded-md">
                           <div>
                             <span className="text-pink-400">{index + 1}.</span>
                             <span className="ml-2 text-white">{loc.city}</span>
                           </div>
                           <span className="text-cyan-400 font-bold">{loc.userCount} Users</span>
                        </li>
                    ))}
                </ul>
            </div>
            
            <Globe
                ref={globeRef}
                globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
                bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
                pointsData={locations}
                pointLat="lat"
                pointLng="lng"
                pointAltitude={0}
                pointRadius={d => 0.2 + (d as UserLocation).userCount * 0.15}
                pointColor={() => '#ec4899'}
                pointLabel={d => `
                    <div class="bg-black/70 backdrop-blur-sm text-white p-2 rounded-md border border-pink-500/50 text-sm shadow-lg font-sans">
                        <b class="font-bold text-base text-cyan-300">${(d as UserLocation).city}, ${(d as UserLocation).country}</b><br/>
                        <span class="text-gray-300">User Count:</span> <span class="text-white font-mono">${(d as UserLocation).userCount}</span>
                    </div>
                `}
                pointsTransitionDuration={1000}
                pointResolution={12}
                rendererConfig={{ antialias: true, alpha: true }}
            />
        </div>
    );
};

export default LocationsPage;