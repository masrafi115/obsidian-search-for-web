export function getSilverBulletSpaceUrl(protocol: string, port: number, spaceName: string): string {
    return `${protocol}127.0.0.1:${port}/${encodeURIComponent(spaceName.trim())}`;
}

export async function throwIfResponseNotOk(response: Response, operation: string): Promise<void> {
    if (response.ok) return;

    const details = await response.text();
    const status = `ERROR CODE: ${response.status}${response.statusText ? ` ${response.statusText}` : ''}`;
    throw new Error(`${operation} failed: ${status}${details ? ` - ${details}` : ''}`);
}
