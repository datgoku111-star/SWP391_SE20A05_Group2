import userDao from '../dao/userDao.js'

class ProfileController {
  async getProfile(req, res) {
    try {
      const accountId = req.user?.id
      if (!accountId) {
        return res.status(401).json({ message: 'Unauthorized' })
      }
      const user = await userDao.findById(accountId)
      if (!user) {
        return res.status(404).json({ message: 'Ngu?i dùng không t?n t?i' })
      }
      return res.status(200).json({ profile: user.profile, account: { username: user.username, role: user.role, type: user.type } })
    } catch (err) {
      return res.status(500).json({ message: err.message })
    }
  }

  async updateProfile(req, res) {
    try {
      const accountId = req.user?.id
      if (!accountId) {
        return res.status(401).json({ message: 'Unauthorized' })
      }

      const { full_name, phone, address, dob } = req.body
      if (!full_name || !phone || !address || !dob) {
        return res.status(400).json({ message: 'Vui lòng di?n d?y d? thông tin h? so.' })
      }

      const updated = await userDao.updateProfile(accountId, { full_name, phone, address, dob })
      if (!updated) {
        return res.status(404).json({ message: 'Không tìm th?y ngu?i dùng d? c?p nh?t.' })
      }

      return res.status(200).json({ message: 'C?p nh?t h? so thành công.', profile: updated.profile })
    } catch (err) {
      return res.status(500).json({ message: err.message })
    }
  }
}

export default new ProfileController()
