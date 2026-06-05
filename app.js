const express=require('express');
const mysql=require('mysql');
const bodyParser=require('body-parser');
const app=express();

app.set('view engine','ejs');
app.use(bodyParser.urlencoded({extended:false}));

const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'',
    database:'practica3'
});

db.connect((err)=>{
    if(err){throw err;}
    console.log('Conectado a BD');
});

app.get('/',(req,res)=>{
    let sql="SELECT * FROM equipos";
    db.query(sql,(err,results)=>{
        if(err){throw err;}
        res.render('index',{equipos:results});
    });
});

app.post('/guardar',(req,res)=>{
    let data={tipo_equipo:req.body.tipo_equipo,marca:req.body.marca,numero_serie:req.body.numero_serie,estado_operativo:req.body.estado_operativo};
    let sql="INSERT INTO equipos SET ?";
    db.query(sql,data,(err,results)=>{
        if(err){throw err;}
        res.redirect('/');
    });
});

app.get('/editar/:id',(req,res)=>{
    let id=req.params.id;
    let sql="SELECT * FROM equipos WHERE id="+db.escape(id);
    db.query(sql,(err,result)=>{
        if(err){throw err;}
        res.render('editar',{equipo:result[0]});
    });
});

app.post('/actualizar',(req,res)=>{
    let id=req.body.id;
    let sql="UPDATE equipos SET tipo_equipo=?, marca=?, numero_serie=?, estado_operativo=? WHERE id=?";
    db.query(sql,[req.body.tipo_equipo,req.body.marca,req.body.numero_serie,req.body.estado_operativo,id],(err,results)=>{
        if(err){throw err;}
        res.redirect('/');
    });
});

app.get('/eliminar/:id',(req,res)=>{
    let id=req.params.id;
    let sql="DELETE FROM equipos WHERE id="+db.escape(id);
    db.query(sql,(err,results)=>{
        if(err){throw err;}
        res.redirect('/');
    });
});

app.listen(3000,()=>{
    console.log('Servidor en puerto 3000');
});