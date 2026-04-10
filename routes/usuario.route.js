import express from "express";

const router = express.Router();

let ALUNOSDS2A = [
    {id: 1, nome: "nico", email:"nico@gmail.com"},
    {id: 2, nome: "tito", email:"tito@gmail.com"},
    {id: 3, nome: "tico", email:"tico@gmail.com"}
];

/**
 * @swagger
 * /usuarios:
 *  get:
 *      summary: Listar usuarios
 *      tags: [Usuarios]
 *      responses:
 *          200:
 *              desciption: Lista de alunos retornada com sucesso
*/
router.get("/",(req, res)=> {
    res.status(200).json(ALUNOSDS2A);

});


/**
 * @swagger
 * /usuarios:
 * post:
 *      sumary: Cadastrar um novo usuario
 *      tags: [Usuários]
 *      requestBody:
 *          required: true
 *          content:
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          nome:
 *                              type: string
 *                          email:
 *                              type: string
 *      responses:
 *          201:
 *              description:" Usuário criado com sucesso"
 *          400:
 *              description: "Gentileza anexar nome e email"
 */
router.post("/",(req, res)=>{
   // console.log(req.body);
   const {nome, email} = req.body;

   if(!nome && !email){
    return res.status(400).json({
        msg: "Gentileza anexar nome e email"
    })
   }

   const novoAluno = {
    id : ALUNOSDS2A.length + 1,
    nome,
    email
   };

   ALUNOSDS2A.push(novoAluno);

   res.status(201).json({
    msg: "Usuário cadastrado com sucesso"
   })
})

export default router;