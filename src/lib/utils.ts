const basePath = '/webpage';

export function getImagePath(path: string): string {
    if (!path) return path;
    if (path.startsWith(basePath)) return path;
    return `${basePath}${path}`;
}
