export function createHandler(handlers = {}) {
    return async (req, res) => {
        const method = req.method?.toLowerCase()
        if (!handlers[method]) {
            return res.status(405).json({ message: 'Method Not Allowed' })
        }
        try {
            await handlers[method](req, res)
        } catch (err) {
            console.log(`API ERROR : `, err)
            return res.status(500).json({
                message: 'Internal Server Error',
            })
        }
    }
}