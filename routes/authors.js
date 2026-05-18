const express = require('express')
const router = express.Router()
const Author = require('../models/author')

//All Authors Routes
router.get('/' ,async (req,res) => {
    try{
        const authors = await Author.find({})
        res.render('authors/index', {authors: authors})
    }catch{
        res.redirect('/')
    }
    
})

router.get('/new' , (req,res) => {
    res.render('authors/new', {author: new Author()})
})

router.get('/search' ,async (req,res) => {
    try{
        const authors = await Author.find({name: new RegExp(req.query.name, 'i')})
        res.render('authors/search', {authors: authors})
    }catch{
        res.redirect('/')
    }   
})

//New Author Routes 
router.get('/products' , (req,res) => {
    res.render('authors/products')
})
 //Create Author Routes
router.post('/' ,async (req,res) => {
    const author = new Author({
        name: req.body.name
    })
    try {
        const newAuthor = await author.save();
        res.redirect('/authors');
    } catch (err) {
        res.render('authors/new', {
            author: author,
            errorMessage: "Error creating Author"
        });
    }
});
          //  res.render('authors/new', {
           //     author: author,
             //   errorMessage: "Error creating Author"
        //    });
      //  } 
    //        res.redirect('/authors')
       
   // });
//});


module.exports = router