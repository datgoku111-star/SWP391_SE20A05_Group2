// Dev-only middleware: sets req.user from headers for testing
export default function devAuthMiddleware(req, res, next) {
    try {
        const role = req.header('x-user-role');
        if (role) {
            req.user = {
                username: req.header('x-user') || 'dev',
                role
            };
        }
        next();
    } catch (err) {
        next();
    }
}
