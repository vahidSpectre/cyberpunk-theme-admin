import React, { useState, useEffect, useRef } from 'react';

const generateLogLine = () => {
    const prefixes = ['[INFO]', '[WARN]', '[ERROR]', '[DEBUG]', '[TRACE]'];
    const actions = ['Initializing subsystem', 'Authenticating user', 'Data packet received', 'Firewall breach attempt', 'Querying database', 'Compiling kernel', 'Memory allocation', 'Cycle complete'];
    const subjects = ['CORE_AI', 'NODE_734', 'USER_GLITCH', 'SYS_NETWORK', 'DB_MAIN', 'QUANTUM_CPU', 'CRYPTO_MODULE'];
    const outcomes = ['SUCCESS', 'FAILED', 'PENDING', 'TIMEOUT', 'DENIED'];

    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    const action = actions[Math.floor(Math.random() * actions.length)];
    const subject = subjects[Math.floor(Math.random() * subjects.length)];
    const outcome = outcomes[Math.floor(Math.random() * outcomes.length)];
    const hash = `0x${[...Array(8)].map(() => Math.floor(Math.random() * 16).toString(16)).join('')}`;

    let color = 'text-gray-400';
    if (prefix === '[ERROR]' || outcome === 'FAILED' || outcome === 'DENIED') color = 'text-pink-400';
    if (prefix === '[WARN]') color = 'text-yellow-400';
    if (outcome === 'SUCCESS') color = 'text-green-400';

    return {
        id: Date.now() + Math.random(),
        text: `${prefix} ${new Date().toLocaleTimeString()} :: ${action}: ${subject} -> ${outcome} [${hash}]`,
        color,
    };
};


const LiveLogFeed: React.FC = () => {
    const [logs, setLogs] = useState<Array<{ id: number, text: string, color: string }>>([]);
    const feedRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const initialLogs = Array.from({ length: 20 }, generateLogLine);
        setLogs(initialLogs);

        const interval = setInterval(() => {
            setLogs(prevLogs => {
                const newLogs = [...prevLogs, generateLogLine()].slice(-50); // Keep last 50 logs
                return newLogs;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (feedRef.current) {
            feedRef.current.scrollTop = feedRef.current.scrollHeight;
        }
    }, [logs]);

    return (
        <div ref={feedRef} className="h-full w-full bg-black/50 p-4 rounded-md font-mono text-xs overflow-y-auto border border-gray-800">
            {logs.map(log => (
                <p key={log.id} className={`whitespace-nowrap ${log.color}`}>
                    <span className="animate-[fadeIn_0.5s_ease-in-out] block">{`> ${log.text}`}</span>
                </p>
            ))}
        </div>
    );
};

export default LiveLogFeed;
