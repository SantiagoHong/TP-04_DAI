export function HoraActual() {
    const fecha = new Date()
    const hora = fecha.getHours()
    const minutos = fecha.getMinutes()
    const segundos = fecha.getSeconds()
    return `La hora actual es: ${hora}:${minutos}:${segundos}`
}

export function FechaCompleta() {
    const fecha = new Date()

    const fechaCompleta = new Intl.DateTimeFormat('es-ES', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    }).format(fecha)

    return fechaCompleta
}
