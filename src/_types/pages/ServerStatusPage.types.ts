export interface ServerInfo {
    name: string;
    ip: string;
    location: string;
    kernel: string;
    platform: string;
    uptime: number; // in seconds
}

export interface HardwareInfo {
    component: string;
    detail: string;
}

export interface ServerProcess {
    pid: number;
    user: string;
    cpu: number;
    mem: number;
    command: string;
}

export interface ServerStatusData {
    serverInfo: ServerInfo;
    hardwareInfo: HardwareInfo[];
    processes: ServerProcess[];
    cpuUsage: number;
    memUsage: number;
    diskUsage: number;
    networkIn: number; // kbps
    networkOut: number; // kbps
    processCount: number;
}
