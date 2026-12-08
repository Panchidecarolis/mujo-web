/** Resuelve rutas de /public respetando el `base` del build (relativo en la preview). */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
