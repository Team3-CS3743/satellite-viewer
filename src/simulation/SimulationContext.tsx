import {createContext} from 'react';

export type SimulationSpeed = 
-10000 | -1000 | -100 | -10 | -1 | 1 | 10 | 100 | 1000 | 10000;

interface SimulationContextType {
    isPlaying: boolean;
    speed: SimulationSpeed;
    currentTime: Date;

    play: () => void;
    pause: () => void;
    setSpeed: (speed: SimulationSpeed) => void;
    seekTo: (time: Date) => void;

    seekRequest: Date | null;
    clearSeekRequest: () => void;
    setCurrentTime: (time: Date) => void;
}

export const SimulationContext = createContext<SimulationContextType | null>(null);