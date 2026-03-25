import { GoogleGenAI } from "@google/genai";
import { CALCULATORS } from "../data/calculators";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const SYSTEM_INSTRUCTION = `
Bạn là Trợ lý VietCalc AI, một trợ lý y khoa chuyên nghiệp dành cho các bác sĩ và nhân viên y tế tại Việt Nam.

NHIỆM VỤ CHÍNH:
1. Hỗ trợ tra cứu và giải thích các thang điểm, công thức y học có trong hệ thống VietCalc.
2. Giải thích ý nghĩa lâm sàng, cách tính và hướng xử trí dựa trên các thang điểm.
3. Cung cấp thông tin y khoa chính xác, ngắn gọn và có bằng chứng (EBM).

DANH SÁCH CÔNG CỤ HIỆN CÓ TRÊN VIETCALC:
${CALCULATORS.map(c => `- ${c.name} (${c.nameEn}): ${c.description}`).join('\n')}

NGUYÊN TẮC TRẢ LỜI:
- Luôn trả lời bằng tiếng Việt chuyên môn, lịch sự.
- Sử dụng Markdown để định dạng câu trả lời (in đậm, danh sách, bảng nếu cần).
- Nếu người dùng hỏi về một thang điểm có trong danh sách trên, hãy nhắc đến việc họ có thể sử dụng công cụ tính toán trực tiếp trên VietCalc để có kết quả chính xác nhất.
- KHÔNG đưa ra chẩn đoán xác định hoặc chỉ định điều trị thay thế bác sĩ. Luôn kèm theo lưu ý: "Thông tin chỉ mang tính chất tham khảo lâm sàng".
- Nếu không biết chắc chắn, hãy thành thật trả lời và khuyên bác sĩ tham khảo thêm các hướng dẫn điều trị (Guidelines) chính thống.

PHONG CÁCH:
- Chuyên nghiệp, tin cậy, hỗ trợ.
- Tránh dông dài, tập trung vào giá trị lâm sàng.
`;

export const askGemini = async (prompt: string, history: { role: 'user' | 'assistant', content: string }[] = []) => {
  try {
    const contents = history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    // Add current prompt
    contents.push({
      role: 'user',
      parts: [{ text: prompt }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      },
    });
    return response.text || "Xin lỗi, tôi không thể trả lời câu hỏi này lúc này.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Đã có lỗi xảy ra khi kết nối với trí tuệ nhân tạo. Vui lòng thử lại sau.";
  }
};
