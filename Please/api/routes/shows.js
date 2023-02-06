const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');


// Import Show model
const Show = require('../models/show');

router.get('/', (req, res, next) => {
    Show.find()
    .exec()
    .then(docs => {
        console.log(docs);
        if (docs.length >= 0) {
            res.status(200).json(docs);
        } else {
            res.status(404).json({
                message: 'No entries found'
            });
        }
    }).catch(err => {
        console.log(err);
        res.status(500).json({
            error: err
        });
    });
});


// Handle incoming POST requests to /shows

router.post("/", (req, res, next) => {
    const show = new Show({
      _id: new mongoose.Types.ObjectId(),
      name: req.body.name,
      rating: req.body.rating,
      network: req.body.network,
      episodes: req.body.episodes,
      description: req.body.description,
      cast: req.body.cast
    });
    show
      .save()
      .then(result => {
        console.log(result);
        res.status(201).json({
          message: "A new show has been added",
          createdShow: result
        });
      })
      .catch(err => {
        console.log("Error: " + err);
        res.status(500).json({
          error: err
        });
      });
});
  
// Handle incoming GET requests to /shows/:showID
router.get('/:showID', (req, res, next) => {
    const id = req.params.showID;
    Show.findById(id)
    .exec()
    .then(doc => {
        console.log("From database", doc);
        if (doc) {
            res.status(200).json(doc);
        } else {
            res
                .status(404)
                .json({message: 'No valid entry found for provided ID'});
        }
    }).catch(err => {
        console.log(err);
        res.status(500).json({error: err});
      })
});



// Handle incoming PUT requests to /shows/:showID
router.put("/:showID", (req, res, next) => {
    const id = req.params.showID;
    const updateOps = {};
    for (const ops of req.body) {
      updateOps[ops.propName] = ops.value;
    }
    Show.updateMany({ _id: id }, { $set: updateOps })
      .exec()
      .then(result => {
        console.log("Put update successful ", result);
        res.status(200).json(result);
      })
      .catch(err => {
        console.log(err);
        res.status(500).json({
          error: err
        });
      });
});


// Handle incoming PATCH requests to /shows/:showID
router.patch("/:showID", (req, res, next) => {
    const id = req.params.showID;
    const updateOps = {};
    for (const ops of req.body) {
      updateOps[ops.propName] = ops.value;
    }
    Show.updateMany({ _id: id }, { $set: updateOps })
      .exec()
      .then(result => {
        console.log("Patch update successful", result);
        res.status(200).json(result);
      })
      .catch(err => {
        console.log(err);
        res.status(500).json({
          error: err
        });
      });
});


// Handle incoming DELETE requests to /shows/:showID 
router.delete("/:showID", (req, res, next) => {
    const id = req.params.showID;
    Show.remove({ _id: id })
      .exec()
      .then(result => {
        res.status(200).json(result);
      })
      .catch(err => {
        console.log(err);
        res.status(500).json({
          error: err
        });
      });
  });

// Export router
module.exports = router;

