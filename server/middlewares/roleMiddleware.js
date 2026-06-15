// roleMiddleware.js
export function requireRole(allowedRoles = []) {
	return (req, res, next) => {
		try {
			// Expecting `req.user` to be set by authentication middleware
			const user = req.user;
			if (!user) return res.status(401).json({ message: 'Unauthorized' });

			const role = user.role;
			if (!role || !allowedRoles.includes(role)) {
				return res.status(403).json({ message: 'Forbidden: insufficient role' });
			}
			next();
		} catch (err) {
			return res.status(500).json({ message: err.message });
		}
	};
}
