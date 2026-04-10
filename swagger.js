import { version } from "node:os";
import { title } from "node:process";
import swaggerJSDoc from "swagger-jsdoc";

const options = {

    definition : {
     
        openapi : "3.0.0",
    
        info:{
            title:"API em node.js com Express",

            version: "1.0.0",

            description: "Documentação da API com swagger"
        },
        
        servers: [
            {
                url: "http://localhost:3000"
            }
        ]
    },

    apis: ["./server.js","./routes/usuario.route.js"]
};

const swaggerSpec = swaggerJSDoc(options);


export default swaggerSpec; 