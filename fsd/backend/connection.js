const mongoose=require('mongoose');

// mongoose.connect('mongodb+srv://amrithamanikandan162005:amritha@amritha.e10c6.mongodb.net/expense?retryWrites=true&w=majority&appName=AMRITHA')
// .then(()=>console.log('connected!'))
// .catch((err)=>console.log(err));
mongoose.connect("mongodb+srv://amrithamanikandan162005:amritha@amritha.e10c6.mongodb.net/expenseDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));