// const { envs } =require('./config/env')
import { envs } from './config/env.js'
// import { startServer } =require('./server/server')
import { startServer } from './server/server.js'


const main = () => {
    startServer({
        port: envs.PORT,
        public_path: envs.PUBLIC_PATH
    })
}

// funcion agnostica autoconvocada
// agnostica porque no tiene nombre
// autoconvocada porque la ejecutamos con los parantesis del final
( async () => {
    main()
})()