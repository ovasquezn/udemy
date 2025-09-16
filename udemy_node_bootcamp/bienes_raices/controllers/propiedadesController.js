const adminPropiedades = async (req, res) => {
    res.render('propiedades/admin', {
        pagina: 'Administrar propiedades',
        nav: true
    })
}

const crearPropiedad = async (req, res) => {
    res.render('propiedades/crear', {
        pagina: 'Crear nueva propiedad',
        nav: true
    })
}

export {
    adminPropiedades,
    crearPropiedad
}