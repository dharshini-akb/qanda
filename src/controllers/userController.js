import User from '../models/User.js'

export const getMe = async (req, res) => {
  res.json(req.user)
}

export const updateMe = async (req, res) => {
  const { name, avatarUrl } = req.body
  try {
    const updated = await User.findByIdAndUpdate(req.user._id, { name, avatarUrl }, { new: true })
    res.json({ id: updated._id, name: updated.name, email: updated.email, avatarUrl: updated.avatarUrl })
  } catch (e) {
    res.status(400).json({ message: 'Update failed' })
  }
}
