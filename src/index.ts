import "reflect-metadata"
import app from './app'

const PORT = process.env.PORT;

app.listen(PORT,()=>{
    console.log(`server running successfully on PORT ${PORT}`)
})