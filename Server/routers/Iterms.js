const express = require("express");
const Iterms = require("../controller/Iterms");
const User = require("../controller/user");
const ProductsSchema = require("../models/productschema");
const Cart = require ('../models/Cartschema')



const router = express.Router();

router.get( "/detail/:id",async (req, res, next) =>{
    const id = req.params.id;
    const data = await ProductsSchema.findById({_id:id});

    if (!data){
        return next(next("could not find item with this id.",404));
    }
    res.json({data});
})

router.get("/category/Desk", async (req, res) =>{
    const product = await ProductsSchema.find()
    
    res.json(product)
});
router.get("/category/Laptop", async (req, res) =>{
    const product = await ProductsSchema.find()
    
    res.json(product)
});

router.post("/cart", async (req, res, next) =>{
     const {uId, productId, quantity}  =req.body;
    //  console.log(uId,productId)

     const cart = new Cart({
        uid: uId,
        Iid: productId,
        quantity
     });

     try{
        await cart.save();
     } catch (err){
        return next(new (err,422));
     }

     res.status(200).json({msg:"done"});
});
router.post("/create", async (req,res) =>{
    
    const {name,photo,productType,price,rating,timeleft,category,description,totalsales} = req.body
    // console.log(name)
    
   const newItem = new ProductsSchema ({
    name,
    image:photo,productType,price,rating,timeLeft:timeleft,category,description,totalSales:totalsales
   })
   try{
    await newItem.save();

   }catch(error){
    console.log(error)
    return res.json({msg:"check"})
    
   }
   res.json({msg:"user is create"})
})
router.patch("/edit/:id", async (req, res, next) =>{
    const id = req.params.id;
    const {name,photo,productType,price,rating,timeleft,category,description,totalsales} = req.body
    

    const cart = await ProductsSchema.updateOne(
        {_id: id},
        { $set: {
            name,
            image:photo,productType,price,rating,timeLeft:timeleft,category,description,totalSales:totalsales
           } }
    );
    res.json({cart})
});

router.get("/cart/:id", async (req, res, next) =>{
     const id = req.params.id;
    //  console.log(id)

     const datas = await Cart.find({ uid: id}).populate("Iid");
     res.json(datas);
});

router.delete("/cart/:id", async(req, res, next) =>{
    const id = req.params.id;

    const cart = await Cart.findById(id);

    if(!cart) {
        return next(new ("could not find cart data.",404));
    }

    try{
        await Cart.findByIdAndDelete(id);
    } catch (err) {
        return next(new (err, 404));
    }

    res.json({msg:"done"});
});

router.delete("/item/:id", async(req, res, next) =>{
    const id = req.params.id;

    const cart = await ProductsSchema.findById(id);

    if(!cart) {
        return next(new ("could not find cart data.",404));
    }

    try{
        await ProductsSchema.findByIdAndDelete(id);
    } catch (err) {
        return next(new (err, 404));
    }

    res.json({msg:"done"});
});
router.patch("/cart/:id", async (req, res, next) =>{
    const id = req.params.id;
    const {quantity} = req.body;
    // console.log(quantity)

    const cart = await Cart.updateOne(
        {_id: id},
        { $set: { quantity: quantity } }
    );
    res.json({cart})
});

router.delete("/all/:id", async(req, res, next) =>{
    const id = req.params.id;

    await Cart.deleteMany({uid:id}).then(() =>{
        res.status(200).json({msg:"done"})
    }).catch((err) => {
        return next(new ("cloud not find this user cart data.", 404));
    })
})




module.exports = router

