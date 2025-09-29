import { createHandler } from "@/lib/createHandler";
import axios from "axios";
const COST_KEY = process.env.SHIPPING_COST_KEY

const handler = createHandler({
    post: async (req, res) => {
        try {
            console.log('[RAJA-ONGKIR] | REQUEST | ', COST_KEY)
            const { origin, destination, weight, courier } = req.body
            const payload = new URLSearchParams({
                origin: String(origin),
                destination: String(destination),
                weight: String(weight),
                courier: String(courier),
            });
            const response = await axios.post(
                `${process.env.RAJAONGKIR_BASE_URL}/calculate/domestic-cost`, payload, {
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                    "key": COST_KEY,
                },
            });
            const { data } = response.data
            console.log(`[RAJA-ONGKIR] | RESPONSE | `, response.data)
            return res.status(200).json(data)
        } catch (err) {
            console.log('[RAJA-ONGKIR] | ERROR | ', err)
            return res.status(500).json({
                message: 'Internal Server Error',
            })
        }
    }
})

export default handler