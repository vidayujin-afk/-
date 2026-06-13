module.exports = async (req, res) => {
    const { date } = req.query;
    if (!date) {
        return res.status(400).json({ error: "date query parameter is required" });
    }

    const apiKey = process.env.NEIS_API_KEY;
    const officeCode = "J10"; // 경기도교육청
    const schoolCode = "7679103"; // 능동중학교

    if (!apiKey) {
        return res.status(500).json({ error: "NEIS_API_KEY environment variable is not set" });
    }

    const url = `https://open.neis.go.kr/hub/mealServiceDietInfo?KEY=${apiKey}&Type=json&pIndex=1&pSize=100&ATPT_OFCDC_SC_CODE=${officeCode}&SD_SCHUL_CODE=${schoolCode}&MLSV_YMD=${date}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            return res.status(response.status).json({ error: `NEIS API error: ${response.statusText}` });
        }
        const data = await response.json();
        res.status(200).json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
