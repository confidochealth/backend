const Blog = require('../models/Blog')

function slugify(title) {
  return title.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-') + '-' + Date.now().toString(36)
}

// Public — anyone can read published blogs
exports.list = async (req, res) => {
  const { category } = req.query
  const filter = { published: true }
  if (category) filter.category = category

  const blogs = await Blog.find(filter)
    .populate('author', 'name role')
    .sort('-createdAt')
    .select('-content') // list view doesn't need full content
  res.json({ blogs })
}

exports.getBySlug = async (req, res) => {
  const blog = await Blog.findOne({ slug: req.params.slug, published: true }).populate('author', 'name role')
  if (!blog) return res.status(404).json({ message: 'Blog not found' })
  res.json(blog)
}

// Protected — only admin or doctor can create
exports.create = async (req, res) => {
  if (!['admin', 'doctor'].includes(req.user.role)) {
    return res.status(403).json({ message: 'Only admins and doctors can publish blogs' })
  }

  const blog = await Blog.create({
    ...req.body,
    slug: slugify(req.body.title),
    author: req.user.id,
    authorRole: req.user.role,
  })
  res.status(201).json(blog)
}

// Only the author (or admin) can edit/delete
exports.update = async (req, res) => {
  const blog = await Blog.findById(req.params.id)
  if (!blog) return res.status(404).json({ message: 'Blog not found' })

  if (blog.author.toString() !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'You can only edit your own blogs' })
  }

  Object.assign(blog, req.body)
  await blog.save()
  res.json(blog)
}

exports.remove = async (req, res) => {
  const blog = await Blog.findById(req.params.id)
  if (!blog) return res.status(404).json({ message: 'Blog not found' })

  if (blog.author.toString() !== req.user.id && req.user.role !== 'admin') {
    return res.status(403).json({ message: 'You can only delete your own blogs' })
  }

  await blog.deleteOne()
  res.json({ message: 'Blog deleted' })
}

// For the writer's own dashboard (drafts + published)
exports.mine = async (req, res) => {
  const blogs = await Blog.find({ author: req.user.id }).sort('-createdAt')
  res.json({ blogs })
}