import { createHandler } from "@/lib/createHandler";
import axios from "axios";

const RAJA_ONGKIR_URL = process.env.RAJAONGKIR_BASE_URL;
const RAJA_ONGKIR_KEY = process.env.SHIPPING_COST_KEY;

const handler = createHandler({
    get: async (req, res) => {
        try {
            const response = await axios.get(`${RAJA_ONGKIR_URL}/destination/province`, {
                headers: {
                    key: RAJA_ONGKIR_KEY,
                },
            });

            return res.status(200).json(response.data);
        } catch (err) {
            console.error("[RAJA-ONGKIR] | ERROR | ", err.response?.data || err.message);
            return res.status(500).json({ message: "Internal Server Error" });
        }
    },
});

export default handler;
