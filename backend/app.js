// app.js
import express from 'express'
import cookieParser from 'cookie-parser'
import prisma from './prisma.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { sendMail } from "./mail.mjs"
import { generateCode } from './generate_code.js'



const app = express()
const email2code = {}; //pour pouvoir faire correspondre un code a un email
const secret = process.env.SECRET




// --------------------  SPARSERS  ----------------------------------

//app.use('/assets', express.static('./assets'))
app.use(express.json()) //permet de sparser les requetes et renvoie dans un body
app.use(cookieParser())  // permet de sparser les cookies 



// --------------------  REQUEST TO DISPLAY PAGE  -------------------


// app.post('/check_credentials', async (req, res) => {
//    await sendMail( {
//       to: "clementdufullstack@yopmail.com",
//       subject: "test_fonction",
//       html: "Test envoie via fonction"
//    });
// })





// --------------------  LOGIN  ----------------------------------

// Verifier si l'utilisateur entre est deja inscrit 
app.post("/api/check_login", async (req, res) => {
   const { email, password } = req.body;
   const user = await prisma.user.findUnique( { where: { email } }); //permet de chercher l'email dans la base de données

   if ( user ) {
      const code = generateCode();
      //email2code[email] = code;
      //console.log("email2code :", email2code);

      const checkPwd = await bcrypt.compare(password, user.password);  // retourne un boolean si le mdp est vrai par rapport au hash
      if ( checkPwd ) {
         // sendMail( {
         //    to: email,
         //    subject: "Code de Verification",
         //    html: `Votre code est : ${code}`,
         // });
         email2code[email] = code;
         console.log("email2code :", email2code);

         res.cookie('codeWait', "dummy", { maxAge: 60 * 1000 } );
         res.sendStatus(200);
      } else {
         res.sendStatus(403);
      }
   } else {
      res.sendStatus(403);
   }
});

// Verifier le code de confirmatin de connexion
app.post("/api/check_login_verify", async(req, res) => {
   const { code, email } = req.body;
   const cookie = req.cookies;

   if ( 'codeWait' in cookie ) {
      if ( email2code[email] === parseInt(code)) {
         res.sendStatus(200);
      } else {
         res.sendStatus(403);
      } 
   } else { 
      res.sendStatus(404);
   }
})



// --------------------  REGISTER  ----------------------------------

// Verifier si le mail est deja utilisee
app.post("/api/check_email", async(req, res) => {
   const { email } = req.body; 
   const user = await prisma.user.findUnique( { where: { email } } );

   if ( user ) {
      res.sendStatus(403);
   } else {
      const code = generateCode();
      // sendMail( {
      //    to: email,
      //    subject: "Code de Verification",
      //    html: `Votre code est : ${code}`,
      // });
      email2code[email] = code;
      console.log("email2code :", email2code);

      res.cookie('codeWait', "dummy", { maxAge: 60 * 1000 } );
      res.sendStatus(200);
   };
});

// Verifier l'adresse mail
app.post('/api/check_register_verify', async (req, res) => {
   const { email, code } = req.body;
   const cookie = req.cookies;

   if ( 'codeWait' in cookie ) {
      if ( email2code[email] === parseInt(code)) {
         res.sendStatus(200);
      } else {
         res.sendStatus(403);
      } 
   } else { 
      res.sendStatus(404);
   }
});

// Enregistrer l'utilisateur 
app.post('/api/check_name_pwd', async (req, res) => {
   const { email, name, pwd, pwdConfirm } = req.body;
   //console.log("data recupere : ", email, name, pwd, pwdConfirm);

   if ( pwd === pwdConfirm ) {
      const hashPwd = await bcrypt.hash(pwd, 5);
      const createUser = await prisma.user.create({ data: { email: email, name: name, password: hashPwd}}); 
      res.sendStatus(200);
   } else {
      res.sendStatus(403);
   }
});



// --------------------  FORGOTTEN PASSWORD  ----------------------------------
// Vérifier si l'adresse mail est lié à un compte
app.post('/api/check_forgotten_pwd', async (req, res) => {
   const { email } = req.body;
   const user = await prisma.user.findUnique({ where: { email } });

   if ( user ) { 
      const code = generateCode();
      // sendMail( {
      //    to: email,
      //    subject: "Code de Verification",
      //    html: `Votre code est : ${code}`,
      // });
      email2code[email] = code;

      console.log("code genere :", code);
      
      res.cookie('codeWait', "dummy", { maxAge: 60 * 1000 } );
      res.sendStatus(200);
   } else {
      res.sendStatus(403);
   }
});

// Verifier l'adresse mail 
app.post('/api/check_forgotten_pwd_verify', async (req, res) => {
   const { email, code } = req.body;
   const cookie = req.cookies;

   if ( 'codeWait' in cookie ) {
      if ( email2code[email] === parseInt(code)) {
         res.sendStatus(200);
      } else {
         res.sendStatus(403);
      } 
   } else { 
      res.sendStatus(404);
   }
});

// Modifier le mot de passe 
app.post('/api/check_new_pwd', async (req, res) => {
   const { email, pwd, pwdConfirm } = req.body;
   //console.log("data recupere : ", email, pwd, pwdConfirm);

   if ( pwd === pwdConfirm ) {
      const hashPwd = await bcrypt.hash(pwd, 5);
      const updatePwd = await prisma.user.update({ where: { email }, data: { password: hashPwd } }); 
      res.sendStatus(200);
   } else {
      res.sendStatus(403);
   }
});





const PORT = process.env.PORT || 3002
app.listen(PORT, () => {
   console.log(`Server listening on port http://localhost:${PORT}`)
})