/** Resuelve rutas de /public respetando el `base` del build (relativo en la preview). */
export const asset = (path: string) =>
  /^https?:\/\//.test(path) ? path : `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
