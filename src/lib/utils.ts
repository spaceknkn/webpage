const isProd = process.env.NODE_ENV === 'production';
const basePath = isProd ? '/webpage' : '';

export function getImagePath(path: string): string {
    if (!path || !basePath) return path;
    if (path.startsWith(basePath)) return path;
    return `${basePath}${path}`;
}
