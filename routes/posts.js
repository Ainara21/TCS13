const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

router.post('/create', async (req, res) => {
  try {
    const post = new Post({
      title: req.body.title,
      body: req.body.body
    });

    const savedPost = await post.save();
    res.status(201).json(savedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const posts = await Post.find();
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/id/:_id', async (req, res) => {
  try {
    const post = await Post.findById(req.params._id);

    if (!post) {
      return res.status(404).json({ message: 'Publicacion no encontrada' });
    }

    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/title/:title', async (req, res) => {
  try {
    const post = await Post.findOne({ title: req.params.title });

    if (!post) {
      return res.status(404).json({ message: 'Publicacion no encontrada' });
    }

    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.put('/id/:_id', async (req, res) => {
  try {
    const post = await Post.findById(req.params._id);

    if (!post) {
      return res.status(404).json({ message: 'Publicacion no encontrada' });
    }

    post.title = req.body.title !== undefined ? req.body.title : post.title;
    post.body = req.body.body !== undefined ? req.body.body : post.body;

    const updatedPost = await post.save();
    res.status(200).json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.delete('/id/:_id', async (req, res) => {
  try {
    const post = await Post.findById(req.params._id);

    if (!post) {
      return res.status(404).json({ message: 'Publicacion no encontrada' });
    }

    await post.deleteOne();
    res.status(200).json({ message: 'Publicacion eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
