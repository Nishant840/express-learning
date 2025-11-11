const express = require('express');
const port = process.env.PORT || 3000;
const app = express();

app.use(express.json());

app.get('/', function(req, res){
    res.send('Hello World!')
})
app.post('/conversation', function(req, res){
    // console.log(req.headers)
    console.log(req.query.msg)
    res.send({
        msg:"2+2=4"
    })
})
app.listen(port, function(){
    console.log(`Example app is running on ${port}`)
})
