import dotenv from 'dotenv'
import path from 'path'

dotenv.config({
    path: path.join(process.cwd(), '.env')
})

const config = {
    port: process.env.PORT,
    DATABASE_URL: process.env.DATABASE_URL,
    connection_string: process.env.JWT_SECRET as string
}
export default config;