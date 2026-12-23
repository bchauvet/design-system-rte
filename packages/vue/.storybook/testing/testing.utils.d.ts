export declare const focusElementBeforeComponent: () => Promise<void>;
export declare const acceptLogError: (errorMessage: string) => () => void;
export declare const expectLogWarn: (warningMessage: string) => () => () => void;
export declare function expectConsoleErrorDuring(expectedMessage: string, action: () => Promise<void>): Promise<void>;
