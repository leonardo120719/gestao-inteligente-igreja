const express = require("express");
const path = require("path");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.json({limit:"1mb"}));
app.use(express.static(path.join(__dirname,"public")));
app.get("/api/health",(_req,res)=>res.json({status:"ok",app:"Gestão Inteligente da Igreja",version:"0.1.0"}));
app.get("/api/config",(_req,res)=>res.json({
  churchName:process.env.CHURCH_NAME || "Configure o nome da igreja",
  approvalRequired:true,
  roles:["pastor","secretario","lider","membro"],
  modules:["programacao","limpeza","pregacao","visitas","evangelizacao","trabalho"]
}));
app.get("*",(_req,res)=>res.sendFile(path.join(__dirname,"public","index.html")));
app.listen(port,"0.0.0.0",()=>console.log("App listening on "+port));
