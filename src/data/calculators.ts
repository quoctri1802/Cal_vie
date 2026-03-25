import { Calculator } from '../types';

export const CALCULATORS: Calculator[] = [
  {
    id: 'cha2ds2-vasc',
    name: 'Thang điểm CHA₂DS₂-VASc',
    nameEn: 'CHA₂DS₂-VASc Score for Atrial Fibrillation Stroke Risk',
    category: 'Risk Score',
    specialty: 'Cardiology',
    description: 'Ước tính nguy cơ đột quỵ ở bệnh nhân rung nhĩ không do bệnh van tim.',
    whenToUse: 'Sử dụng cho bệnh nhân rung nhĩ để quyết định điều trị kháng đông.',
    clinicalNotes: 'Điểm càng cao, nguy cơ đột quỵ càng lớn. Cần cân nhắc giữa nguy cơ chảy máu và lợi ích kháng đông.',
    nextSteps: 'Điểm ≥ 2 ở nam hoặc ≥ 3 ở nữ: Khuyến cáo kháng đông đường uống (OAC).',
    references: ['Lip GY, et al. Chest. 2010.', 'ESC Guidelines for Atrial Fibrillation.'],
    tags: ['rung nhĩ', 'đột quỵ', 'kháng đông', 'afib', 'stroke', 'anticoagulation'],
    author: 'Gregory YH Lip',
    authorTitle: 'Giáo sư Tim mạch, Đại học Birmingham',
    inputs: [
      { id: 'age', label: 'Tuổi', type: 'select', options: [{ label: '< 65', value: 0 }, { label: '65-74', value: 1 }, { label: '≥ 75', value: 2 }], tooltip: 'Tuổi là yếu tố nguy cơ độc lập quan trọng nhất cho đột quỵ.' },
      { id: 'sex', label: 'Giới tính', type: 'select', options: [{ label: 'Nam', value: 0 }, { label: 'Nữ', value: 1 }], tooltip: 'Nữ giới có nguy cơ đột quỵ cao hơn nam giới trong rung nhĩ.' },
      { id: 'chf', label: 'Suy tim sung huyết (CHF)', type: 'boolean', tooltip: 'Bao gồm suy tim có triệu chứng hoặc bằng chứng khách quan về rối loạn chức năng thất trái.' },
      { id: 'htn', label: 'Tăng huyết áp (HTN)', type: 'boolean', tooltip: 'Huyết áp > 140/90 mmHg hoặc đang điều trị thuốc hạ áp.' },
      { id: 'stroke', label: 'Tiền sử Đột quỵ/TIA/Thuyên tắc mạch', type: 'boolean', tooltip: 'TIA (Cơn thiếu máu não thoáng qua) hoặc thuyên tắc mạch hệ thống.' },
      { id: 'vascular', label: 'Bệnh mạch máu (MI, PAD, mảng xơ vữa ĐMC)', type: 'boolean', tooltip: 'MI: Nhồi máu cơ tim, PAD: Bệnh động mạch ngoại biên.' },
      { id: 'diabetes', label: 'Đái tháo đường', type: 'boolean', tooltip: 'Đường huyết đói > 126 mg/dL hoặc đang dùng thuốc điều trị.' },
    ],
    calculate: (v) => {
      let score = 0;
      score += v.age || 0;
      score += v.sex || 0;
      if (v.chf) score += 1;
      if (v.htn) score += 1;
      if (v.stroke) score += 2;
      if (v.vascular) score += 1;
      if (v.diabetes) score += 1;

      let interpretation = '';
      let severity: 'low' | 'medium' | 'high' = 'low';
      if (score === 0) interpretation = 'Nguy cơ thấp. Không cần kháng đông.';
      else if (score === 1) {
        interpretation = 'Nguy cơ trung bình. Cân nhắc kháng đông hoặc Aspirin.';
        severity = 'medium';
      }
      else {
        interpretation = 'Nguy cơ cao. Khuyến cáo kháng đông mạnh.';
        severity = 'high';
      }

      return { score, interpretation, severity };
    }
  },
  {
    id: 'bmi',
    name: 'Chỉ số khối cơ thể (BMI)',
    nameEn: 'Body Mass Index (BMI)',
    category: 'Formula',
    specialty: 'General',
    description: 'Đánh giá tình trạng dinh dưỡng dựa trên chiều cao và cân nặng.',
    whenToUse: 'Đánh giá béo phì hoặc suy dinh dưỡng ở người trưởng thành.',
    clinicalNotes: 'BMI không phân biệt được khối cơ và khối mỡ.',
    nextSteps: 'Tư vấn chế độ ăn uống và tập luyện dựa trên phân loại.',
    references: ['WHO Guidelines on BMI.'],
    tags: ['cân nặng', 'chiều cao', 'béo phì', 'dinh dưỡng', 'weight', 'height', 'obesity'],
    author: 'Adolphe Quetelet',
    authorTitle: 'Nhà toán học, Thiên văn học, Thống kê học',
    inputs: [
      { id: 'weight', label: 'Cân nặng', type: 'number', unit: 'kg', defaultValue: 60, tooltip: 'Cân nặng đo bằng Kilogram.' },
      { id: 'height', label: 'Chiều cao', type: 'number', unit: 'cm', defaultValue: 165, tooltip: 'Chiều cao đo bằng Centimeter.' },
    ],
    calculate: (v) => {
      const h = (v.height || 0) / 100;
      const w = v.weight || 0;
      if (h === 0) return { score: 0, interpretation: 'Dữ liệu không hợp lệ' };
      const bmi = parseFloat((w / (h * h)).toFixed(1));
      
      let interpretation = '';
      let severity: any = 'normal';
      if (bmi < 18.5) { interpretation = 'Gầy (Underweight)'; severity = 'medium'; }
      else if (bmi < 25) { interpretation = 'Bình thường (Normal)'; severity = 'normal'; }
      else if (bmi < 30) { interpretation = 'Tiền béo phì (Overweight)'; severity = 'medium'; }
      else { interpretation = 'Béo phì (Obese)'; severity = 'high'; }

      return { score: bmi, interpretation, severity };
    }
  },
  {
    id: 'gcs',
    name: 'Thang điểm Glasgow (GCS)',
    nameEn: 'Glasgow Coma Scale (GCS)',
    category: 'Diagnosis',
    specialty: 'Neurology',
    description: 'Đánh giá mức độ tri giác sau chấn thương sọ não.',
    whenToUse: 'Bệnh nhân chấn thương sọ não hoặc hôn mê.',
    clinicalNotes: 'Ghi nhận điểm tốt nhất của từng phần. Nếu có đặt nội khí quản, phần ngôn ngữ ghi là T.',
    nextSteps: 'GCS ≤ 8: Xem xét đặt nội khí quản bảo vệ đường thở.',
    references: ['Teasdale G, Jennett B. Lancet. 1974.'],
    tags: ['tri giác', 'hôn mê', 'chấn thương sọ não', 'coma', 'trauma', 'neurology'],
    author: 'Graham Teasdale & Bryan Jennett',
    authorTitle: 'Giáo sư Ngoại thần kinh, Đại học Glasgow',
    inputs: [
      { id: 'eye', label: 'Mở mắt (Eye Opening)', type: 'select', options: [
        { label: '4 - Tự nhiên', value: 4 },
        { label: '3 - Khi gọi', value: 3 },
        { label: '2 - Khi gây đau', value: 2 },
        { label: '1 - Không đáp ứng', value: 1 },
      ], tooltip: 'Đánh giá khả năng mở mắt của bệnh nhân.' },
      { id: 'verbal', label: 'Lời nói (Verbal Response)', type: 'select', options: [
        { label: '5 - Đúng hướng, rõ ràng', value: 5 },
        { label: '4 - Lẫn lộn', value: 4 },
        { label: '3 - Từ ngữ không phù hợp', value: 3 },
        { label: '2 - Âm vô nghĩa', value: 2 },
        { label: '1 - Không đáp ứng', value: 1 },
      ], tooltip: 'Đánh giá khả năng ngôn ngữ và định hướng.' },
      { id: 'motor', label: 'Vận động (Motor Response)', type: 'select', options: [
        { label: '6 - Theo lệnh', value: 6 },
        { label: '5 - Đáp ứng đúng kích thích đau', value: 5 },
        { label: '4 - Co tay khi đau', value: 4 },
        { label: '3 - Gồng cứng mất vỏ', value: 3 },
        { label: '2 - Duỗi cứng mất não', value: 2 },
        { label: '1 - Không đáp ứng', value: 1 },
      ], tooltip: 'Đánh giá khả năng vận động tốt nhất.' },
    ],
    calculate: (v) => {
      const score = (v.eye || 0) + (v.verbal || 0) + (v.motor || 0);
      let interpretation = '';
      let severity: any = 'normal';
      if (score >= 13) interpretation = 'Chấn thương nhẹ';
      else if (score >= 9) { interpretation = 'Chấn thương trung bình'; severity = 'medium'; }
      else { interpretation = 'Chấn thương nặng (Hôn mê)'; severity = 'high'; }
      return { score, interpretation, severity };
    }
  },
  {
    id: 'wells-pe',
    name: 'Tiêu chuẩn Wells cho Thuyên tắc phổi (PE)',
    nameEn: 'Wells’ Criteria for Pulmonary Embolism',
    category: 'Diagnosis',
    specialty: 'Emergency',
    description: 'Đánh giá xác suất lâm sàng của thuyên tắc phổi.',
    whenToUse: 'Bệnh nhân nghi ngờ thuyên tắc phổi cấp tính.',
    clinicalNotes: 'Sử dụng để quyết định xem có cần làm D-dimer hay chụp CT mạch phổi (CTPA).',
    nextSteps: 'Điểm > 4: PE có khả năng cao (Likely). Cân nhắc chụp CTPA. Điểm ≤ 4: PE ít khả năng (Unlikely). Cân nhắc làm D-dimer.',
    references: ['Wells PS, et al. Ann Intern Med. 2001.'],
    tags: ['thuyên tắc phổi', 'pe', 'd-dimer', 'pulmonary embolism', 'thrombosis'],
    author: 'Philip S. Wells',
    authorTitle: 'Giáo sư Y khoa, Đại học Ottawa',
    inputs: [
      { id: 'signs', label: 'Dấu hiệu lâm sàng của DVT (Sưng chân, đau khi sờ)', type: 'boolean', tooltip: 'DVT: Thuyên tắc tĩnh mạch sâu. Dấu hiệu gồm sưng chân, đau dọc theo tĩnh mạch sâu.' },
      { id: 'alternative', label: 'Chẩn đoán khác ít khả năng hơn PE', type: 'boolean', tooltip: 'PE: Thuyên tắc phổi. Đánh giá xem có chẩn đoán nào khác giải thích được triệu chứng không.' },
      { id: 'hr', label: 'Nhịp tim > 100 lần/phút', type: 'boolean', tooltip: 'Nhịp tim nhanh là dấu hiệu thường gặp trong PE.' },
      { id: 'surgery', label: 'Bất động hoặc phẫu thuật trong 4 tuần qua', type: 'boolean', tooltip: 'Bất động ≥ 3 ngày hoặc phẫu thuật có gây mê toàn thân.' },
      { id: 'history', label: 'Tiền sử DVT hoặc PE', type: 'boolean', tooltip: 'Đã từng được chẩn đoán thuyên tắc tĩnh mạch trước đây.' },
      { id: 'hemoptysis', label: 'Ho ra máu', type: 'boolean', tooltip: 'Dấu hiệu của nhồi máu phổi.' },
      { id: 'cancer', label: 'Ung thư (đang điều trị hoặc trong vòng 6 tháng)', type: 'boolean', tooltip: 'Ung thư làm tăng nguy cơ thuyên tắc mạch.' },
    ],
    calculate: (v) => {
      let score = 0;
      if (v.signs) score += 3;
      if (v.alternative) score += 3;
      if (v.hr) score += 1.5;
      if (v.surgery) score += 1.5;
      if (v.history) score += 1.5;
      if (v.hemoptysis) score += 1;
      if (v.cancer) score += 1;

      let interpretation = '';
      let severity: any = 'normal';
      if (score > 4) { interpretation = 'PE có khả năng cao (Likely)'; severity = 'high'; }
      else { interpretation = 'PE ít khả năng (Unlikely)'; severity = 'low'; }

      return { score, interpretation, severity };
    }
  },
  {
    id: 'ckd-epi',
    name: 'Độ lọc cầu thận (eGFR) - CKD-EPI 2021',
    nameEn: 'eGFR CKD-EPI Creatinine (2021)',
    category: 'Formula',
    specialty: 'Nephrology',
    description: 'Ước tính chức năng thận mà không cần biến chủng tộc.',
    whenToUse: 'Đánh giá và phân độ bệnh thận mạn.',
    clinicalNotes: 'Công thức 2021 mới nhất không sử dụng hệ số chủng tộc để đảm bảo công bằng y tế.',
    nextSteps: 'Phân độ CKD từ G1 đến G5 dựa trên kết quả eGFR.',
    references: ['Inker LA, et al. N Engl J Med. 2021.'],
    tags: ['thận', 'egfr', 'creatinine', 'suy thận', 'kidney', 'renal'],
    author: 'Levey AS, et al.',
    authorTitle: 'Nhóm nghiên cứu CKD-EPI',
    inputs: [
      { id: 'creatinine', label: 'Creatinine huyết thanh', type: 'number', unit: 'mg/dL', defaultValue: 1.0, tooltip: 'Chỉ số đánh giá chức năng lọc của thận.' },
      { id: 'age', label: 'Tuổi', type: 'number', unit: 'năm', defaultValue: 50, tooltip: 'Tuổi ảnh hưởng đến khối lượng cơ và mức lọc cầu thận.' },
      { id: 'sex', label: 'Giới tính', type: 'select', options: [{ label: 'Nam', value: 'male' }, { label: 'Nữ', value: 'female' }], tooltip: 'Nữ giới thường có khối lượng cơ thấp hơn nam giới.' },
    ],
    calculate: (v) => {
      const scr = v.creatinine || 0;
      const age = v.age || 0;
      const isFemale = v.sex === 'female';
      
      if (scr === 0) return { score: 0, interpretation: 'Dữ liệu không hợp lệ' };

      const kappa = isFemale ? 0.7 : 0.9;
      const alpha = isFemale ? -0.241 : -0.302;
      const constant = 142;
      const genderFactor = isFemale ? 1.012 : 1;
      
      const score = constant * 
                    Math.pow(Math.min(scr / kappa, 1), alpha) * 
                    Math.pow(Math.max(scr / kappa, 1), -1.2) * 
                    Math.pow(0.9938, age) * 
                    genderFactor;
      
      const egfr = Math.round(score);
      let interpretation = '';
      let severity: any = 'normal';

      if (egfr >= 90) interpretation = 'G1: Bình thường hoặc cao';
      else if (egfr >= 60) interpretation = 'G2: Giảm nhẹ';
      else if (egfr >= 45) { interpretation = 'G3a: Giảm nhẹ đến trung bình'; severity = 'medium'; }
      else if (egfr >= 30) { interpretation = 'G3b: Giảm trung bình đến nặng'; severity = 'high'; }
      else if (egfr >= 15) { interpretation = 'G4: Giảm nặng'; severity = 'high'; }
      else { interpretation = 'G5: Suy thận (End-stage)'; severity = 'critical'; }

      return { score: egfr, unit: 'mL/min/1.73m²', interpretation, severity };
    }
  },
  {
    id: 'apgar',
    name: 'Chỉ số APGAR',
    nameEn: 'APGAR Score',
    category: 'Diagnosis',
    specialty: 'Pediatrics',
    description: 'Đánh giá tình trạng trẻ sơ sinh ngay sau đẻ.',
    whenToUse: 'Thực hiện lúc 1 phút và 5 phút sau sinh.',
    clinicalNotes: 'Đánh giá nhanh 5 dấu hiệu sinh tồn cơ bản.',
    nextSteps: 'Điểm < 7: Cần hỗ trợ hô hấp hoặc hồi sức sơ sinh.',
    references: ['Apgar V. Curr Res Anesth Analg. 1953.'],
    tags: ['sơ sinh', 'hồi sức', 'newborn', 'pediatrics', 'neonatal'],
    author: 'Virginia Apgar',
    authorTitle: 'Bác sĩ gây mê hồi sức sơ sinh',
    inputs: [
      { id: 'appearance', label: 'Màu sắc da (Appearance)', type: 'select', options: [
        { label: '2 - Hồng hào toàn thân', value: 2 },
        { label: '1 - Thân hồng, chi xanh', value: 1 },
        { label: '0 - Xanh tái hoặc trắng', value: 0 },
      ], tooltip: 'Đánh giá sự tưới máu ngoại vi.' },
      { id: 'pulse', label: 'Nhịp tim (Pulse)', type: 'select', options: [
        { label: '2 - > 100 lần/phút', value: 2 },
        { label: '1 - < 100 lần/phút', value: 1 },
        { label: '0 - Không có nhịp tim', value: 0 },
      ], tooltip: 'Nhịp tim là dấu hiệu quan trọng nhất của hồi sức.' },
      { id: 'grimace', label: 'Phản ứng kích thích (Grimace)', type: 'select', options: [
        { label: '2 - Khóc to, ho, hắt hơi', value: 2 },
        { label: '1 - Nhăn mặt', value: 1 },
        { label: '0 - Không đáp ứng', value: 0 },
      ], tooltip: 'Đánh giá phản xạ với kích thích (như hút đờm).' },
      { id: 'activity', label: 'Trương lực cơ (Activity)', type: 'select', options: [
        { label: '2 - Cử động tốt, co duỗi mạnh', value: 2 },
        { label: '1 - Co nhẹ các chi', value: 1 },
        { label: '0 - Nhẽo, không cử động', value: 0 },
      ], tooltip: 'Đánh giá trương lực cơ của trẻ.' },
      { id: 'respiration', label: 'Nhịp thở (Respiration)', type: 'select', options: [
        { label: '2 - Thở tốt, khóc to', value: 2 },
        { label: '1 - Thở yếu, rên', value: 1 },
        { label: '0 - Không thở', value: 0 },
      ], tooltip: 'Đánh giá nỗ lực hô hấp của trẻ.' },
    ],
    calculate: (v) => {
      const score = (v.appearance || 0) + (v.pulse || 0) + (v.grimace || 0) + (v.activity || 0) + (v.respiration || 0);
      let interpretation = '';
      let severity: any = 'normal';
      if (score >= 7) interpretation = 'Trẻ bình thường';
      else if (score >= 4) { interpretation = 'Ngạt nhẹ/trung bình'; severity = 'medium'; }
      else { interpretation = 'Ngạt nặng, cần hồi sức cấp cứu'; severity = 'critical'; }
      return { score, interpretation, severity };
    }
  },
  {
    id: 'qsofa',
    name: 'Thang điểm qSOFA',
    nameEn: 'Quick SOFA (qSOFA) Score',
    category: 'Risk Score',
    specialty: 'Critical Care',
    description: 'Đánh giá nhanh nguy cơ tử vong ở bệnh nhân nghi ngờ nhiễm trùng ngoài ICU.',
    whenToUse: 'Bệnh nhân nghi ngờ nhiễm trùng tại khoa cấp cứu hoặc khoa phòng thông thường.',
    clinicalNotes: 'qSOFA ≥ 2 điểm gợi ý nguy cơ tử vong cao hoặc nằm ICU kéo dài.',
    nextSteps: 'Nếu qSOFA ≥ 2: Đánh giá thêm điểm SOFA đầy đủ và xem xét chuyển ICU.',
    references: ['Singer M, et al. JAMA. 2016.'],
    tags: ['nhiễm trùng', 'sepsis', 'hồi sức', 'infection', 'icu'],
    author: 'Seymour CW, et al.',
    authorTitle: 'Nhóm nghiên cứu Sepsis-3',
    inputs: [
      { id: 'altered_mental', label: 'Thay đổi trạng thái tâm thần (GCS < 15)', type: 'boolean', tooltip: 'Bất kỳ sự thay đổi nào so với trạng thái bình thường của bệnh nhân.' },
      { id: 'rr', label: 'Nhịp thở ≥ 22 lần/phút', type: 'boolean', tooltip: 'Thở nhanh là dấu hiệu sớm của suy chức năng cơ quan.' },
      { id: 'sbp', label: 'Huyết áp tâm thu ≤ 100 mmHg', type: 'boolean', tooltip: 'Huyết áp thấp gợi ý tình trạng sốc nhiễm khuẩn.' },
    ],
    calculate: (v) => {
      let score = 0;
      if (v.altered_mental) score += 1;
      if (v.rr) score += 1;
      if (v.sbp) score += 1;

      let interpretation = '';
      let severity: any = 'normal';
      if (score >= 2) {
        interpretation = 'Nguy cơ cao (High risk). Cần theo dõi sát và đánh giá SOFA.';
        severity = 'high';
      } else {
        interpretation = 'Nguy cơ thấp (Low risk).';
        severity = 'low';
      }

      return { score, interpretation, severity };
    }
  },
  {
    id: 'curb-65',
    name: 'Thang điểm CURB-65',
    nameEn: 'CURB-65 Score for Pneumonia Severity',
    category: 'Risk Score',
    specialty: 'Infectious Disease',
    description: 'Đánh giá mức độ nặng và nguy cơ tử vong của viêm phổi mắc phải tại cộng đồng.',
    whenToUse: 'Bệnh nhân được chẩn đoán viêm phổi mắc phải tại cộng đồng (CAP).',
    clinicalNotes: 'Giúp quyết định điều trị ngoại trú, nội trú hay ICU.',
    nextSteps: '0-1: Điều trị ngoại trú. 2: Điều trị nội trú ngắn hạn. ≥ 3: Điều trị nội trú tích cực, xem xét ICU.',
    references: ['Lim WS, et al. Thorax. 2003.'],
    tags: ['viêm phổi', 'nhiễm trùng', 'pneumonia', 'lung', 'infection'],
    author: 'Lim WS, et al.',
    authorTitle: 'Nhóm nghiên cứu Thorax',
    inputs: [
      { id: 'confusion', label: 'Lú lẫn (Confusion)', type: 'boolean', tooltip: 'Đánh giá bằng thang điểm tri giác hoặc test nhận thức.' },
      { id: 'urea', label: 'Urea > 7 mmol/L (hoặc BUN > 19 mg/dL)', type: 'boolean', tooltip: 'Urea máu tăng phản ánh mức độ nặng của viêm phổi.' },
      { id: 'rr', label: 'Nhịp thở ≥ 30 lần/phút', type: 'boolean', tooltip: 'Thở rất nhanh là dấu hiệu của suy hô hấp.' },
      { id: 'bp', label: 'HA tâm thu < 90 hoặc HA tâm trương ≤ 60 mmHg', type: 'boolean', tooltip: 'Huyết áp thấp là dấu hiệu của viêm phổi nặng.' },
      { id: 'age', label: 'Tuổi ≥ 65', type: 'boolean', tooltip: 'Tuổi cao là yếu tố nguy cơ độc lập cho tử vong do viêm phổi.' },
    ],
    calculate: (v) => {
      let score = 0;
      if (v.confusion) score += 1;
      if (v.urea) score += 1;
      if (v.rr) score += 1;
      if (v.bp) score += 1;
      if (v.age) score += 1;

      let interpretation = '';
      let severity: any = 'normal';
      if (score <= 1) { interpretation = 'Nguy cơ thấp. Có thể điều trị ngoại trú.'; severity = 'low'; }
      else if (score === 2) { interpretation = 'Nguy cơ trung bình. Cân nhắc nhập viện.'; severity = 'medium'; }
      else { interpretation = 'Nguy cơ cao. Nhập viện tích cực, xem xét ICU.'; severity = 'high'; }

      return { score, interpretation, severity };
    }
  },
  {
    id: 'meld',
    name: 'Thang điểm MELD',
    nameEn: 'Model for End-Stage Liver Disease (MELD) Score',
    category: 'Risk Score',
    specialty: 'Gastroenterology',
    description: 'Dự đoán tỷ lệ tử vong trong 3 tháng ở bệnh nhân bệnh gan giai đoạn cuối.',
    whenToUse: 'Bệnh nhân xơ gan hoặc bệnh gan mạn tính để ưu tiên ghép gan.',
    clinicalNotes: 'Sử dụng các chỉ số: Bilirubin, Creatinine, INR và Natri (MELD-Na).',
    nextSteps: 'Điểm càng cao, mức độ ưu tiên ghép gan càng lớn.',
    references: ['Kamath PS, et al. Hepatology. 2001.', 'Kim WR, et al. N Engl J Med. 2008.'],
    tags: ['gan', 'xơ gan', 'ghép gan', 'liver', 'cirrhosis'],
    author: 'Kamath PS, et al.',
    authorTitle: 'Giáo sư Y khoa, Mayo Clinic',
    inputs: [
      { id: 'bilirubin', label: 'Bilirubin huyết thanh', type: 'number', unit: 'mg/dL', defaultValue: 1.0, tooltip: 'Chỉ số đánh giá chức năng bài tiết của gan.' },
      { id: 'creatinine', label: 'Creatinine huyết thanh', type: 'number', unit: 'mg/dL', defaultValue: 1.0, tooltip: 'Dùng để đánh giá chức năng thận trong hội chứng gan thận.' },
      { id: 'inr', label: 'INR', type: 'number', defaultValue: 1.0, tooltip: 'International Normalized Ratio - Đánh giá chức năng đông máu của gan.' },
      { id: 'sodium', label: 'Natri huyết thanh', type: 'number', unit: 'mEq/L', defaultValue: 140, tooltip: 'Hạ Natri máu là yếu tố tiên lượng xấu ở bệnh nhân xơ gan.' },
      { id: 'dialysis', label: 'Có chạy thận nhân tạo (≥ 2 lần trong tuần qua)?', type: 'boolean', tooltip: 'Nếu có chạy thận, Creatinine sẽ được mặc định là 4.0 mg/dL.' },
    ],
    calculate: (v) => {
      let cr = v.creatinine || 1.0;
      if (v.dialysis || cr > 4.0) cr = 4.0;
      if (cr < 1.0) cr = 1.0;
      
      let bil = v.bilirubin || 1.0;
      if (bil < 1.0) bil = 1.0;
      
      let inr = v.inr || 1.0;
      if (inr < 1.0) inr = 1.0;

      let na = v.sodium || 140;
      if (na < 125) na = 125;
      if (na > 137) na = 137;

      // Original MELD
      const meld = (0.957 * Math.log(cr) + 0.378 * Math.log(bil) + 1.120 * Math.log(inr) + 0.643) * 10;
      const meldScore = Math.round(meld);

      // MELD-Na
      const meldNa = meldScore + 1.32 * (137 - na) - (0.033 * meldScore * (137 - na));
      const finalScore = Math.round(meldNa);

      let interpretation = '';
      let severity: any = 'normal';
      if (finalScore >= 30) { interpretation = 'Nguy cơ tử vong rất cao (> 50% trong 3 tháng)'; severity = 'critical'; }
      else if (finalScore >= 20) { interpretation = 'Nguy cơ tử vong cao'; severity = 'high'; }
      else if (finalScore >= 10) { interpretation = 'Nguy cơ trung bình'; severity = 'medium'; }
      else { interpretation = 'Nguy cơ thấp'; severity = 'low'; }

      return { score: finalScore, interpretation, severity };
    }
  },
  {
    id: 'sofa',
    name: 'Thang điểm SOFA',
    nameEn: 'Sequential Organ Failure Assessment (SOFA) Score',
    category: 'Risk Score',
    specialty: 'Critical Care',
    description: 'Đánh giá mức độ suy chức năng các cơ quan ở bệnh nhân hồi sức cấp cứu.',
    whenToUse: 'Bệnh nhân nằm tại khoa Hồi sức tích cực (ICU).',
    clinicalNotes: 'Điểm SOFA tăng trong 24-48 giờ đầu gợi ý tiên lượng xấu.',
    nextSteps: 'Theo dõi diễn tiến điểm SOFA hàng ngày để đánh giá đáp ứng điều trị.',
    references: ['Vincent JL, et al. Intensive Care Med. 1996.'],
    tags: ['suy đa tạng', 'hồi sức', 'icu', 'organ failure', 'sepsis'],
    author: 'Vincent JL, et al.',
    authorTitle: 'Giáo sư Hồi sức cấp cứu, Đại học Brussels',
    inputs: [
      { id: 'pao2_fio2', label: 'PaO₂/FiO₂ (mmHg)', type: 'select', options: [
        { label: '≥ 400', value: 0 },
        { label: '< 400', value: 1 },
        { label: '< 300', value: 2 },
        { label: '< 200 (với hỗ trợ hô hấp)', value: 3 },
        { label: '< 100 (với hỗ trợ hô hấp)', value: 4 },
      ], tooltip: 'Tỷ lệ giữa áp lực oxy động mạch và phân suất oxy hít vào.' },
      { id: 'platelets', label: 'Tiểu cầu (x10³/µL)', type: 'select', options: [
        { label: '≥ 150', value: 0 },
        { label: '< 150', value: 1 },
        { label: '< 100', value: 2 },
        { label: '< 50', value: 3 },
        { label: '< 20', value: 4 },
      ], tooltip: 'Số lượng tiểu cầu giảm gợi ý rối loạn đông máu.' },
      { id: 'bilirubin', label: 'Bilirubin (mg/dL)', type: 'select', options: [
        { label: '< 1.2', value: 0 },
        { label: '1.2 - 1.9', value: 1 },
        { label: '2.0 - 5.9', value: 2 },
        { label: '6.0 - 11.9', value: 3 },
        { label: '> 12.0', value: 4 },
      ], tooltip: 'Đánh giá chức năng gan.' },
      { id: 'cardio', label: 'Tim mạch (HA và Vận mạch)', type: 'select', options: [
        { label: 'MAP ≥ 70 mmHg', value: 0 },
        { label: 'MAP < 70 mmHg', value: 1 },
        { label: 'Dopamine ≤ 5 hoặc Dobutamine (bất kỳ liều nào)', value: 2 },
        { label: 'Dopamine > 5 hoặc Epinephrine ≤ 0.1 hoặc Norepinephrine ≤ 0.1', value: 3 },
        { label: 'Dopamine > 15 hoặc Epinephrine > 0.1 hoặc Norepinephrine > 0.1', value: 4 },
      ], tooltip: 'MAP: Huyết áp động mạch trung bình. Vận mạch tính bằng µg/kg/phút.' },
      { id: 'gcs', label: 'Thang điểm Glasgow (GCS)', type: 'select', options: [
        { label: '15', value: 0 },
        { label: '13 - 14', value: 1 },
        { label: '10 - 12', value: 2 },
        { label: '6 - 9', value: 3 },
        { label: '< 6', value: 4 },
      ], tooltip: 'Đánh giá chức năng thần kinh.' },
      { id: 'renal', label: 'Thận (Creatinine hoặc Nước tiểu)', type: 'select', options: [
        { label: 'Creatinine < 1.2 mg/dL', value: 0 },
        { label: 'Creatinine 1.2 - 1.9 mg/dL', value: 1 },
        { label: 'Creatinine 2.0 - 3.4 mg/dL', value: 2 },
        { label: 'Creatinine 3.5 - 4.9 mg/dL hoặc Nước tiểu < 500 mL/ngày', value: 3 },
        { label: 'Creatinine > 5.0 mg/dL hoặc Nước tiểu < 200 mL/ngày', value: 4 },
      ], tooltip: 'Đánh giá chức năng bài tiết của thận.' },
    ],
    calculate: (v) => {
      const score = (v.pao2_fio2 || 0) + (v.platelets || 0) + (v.bilirubin || 0) + (v.cardio || 0) + (v.gcs || 0) + (v.renal || 0);
      
      let interpretation = '';
      let severity: any = 'normal';
      if (score >= 15) { interpretation = 'Tỷ lệ tử vong rất cao (> 80%)'; severity = 'critical'; }
      else if (score >= 10) { interpretation = 'Tỷ lệ tử vong cao (40-50%)'; severity = 'high'; }
      else if (score >= 5) { interpretation = 'Tỷ lệ tử vong trung bình'; severity = 'medium'; }
      else { interpretation = 'Tỷ lệ tử vong thấp'; severity = 'low'; }

      return { score, interpretation, severity };
    }
  },
  {
    id: 'has-bled',
    name: 'Thang điểm HAS-BLED',
    nameEn: 'HAS-BLED Score for Major Bleeding Risk',
    category: 'Risk Score',
    specialty: 'Cardiology',
    description: 'Ước tính nguy cơ chảy máu lớn ở bệnh nhân rung nhĩ đang dùng kháng đông.',
    whenToUse: 'Bệnh nhân rung nhĩ chuẩn bị hoặc đang điều trị kháng đông.',
    clinicalNotes: 'Điểm ≥ 3 gợi ý nguy cơ chảy máu cao, cần thận trọng và theo dõi sát.',
    nextSteps: 'Điểm cao không phải là chống chỉ định kháng đông, nhưng cần kiểm soát các yếu tố nguy cơ có thể thay đổi được.',
    references: ['Pisters R, et al. Chest. 2010.'],
    tags: ['chảy máu', 'rung nhĩ', 'kháng đông', 'bleeding', 'afib', 'anticoagulation'],
    author: 'Pisters R, et al.',
    authorTitle: 'Bác sĩ Tim mạch, Hà Lan',
    inputs: [
      { id: 'htn', label: 'Tăng huyết áp (HA tâm thu > 160 mmHg)', type: 'boolean', tooltip: 'Huyết áp tâm thu hiện tại hoặc tiền sử tăng huyết áp không kiểm soát.' },
      { id: 'renal', label: 'Chức năng thận bất thường (Chạy thận, ghép thận hoặc Cr > 2.26 mg/dL)', type: 'boolean', tooltip: 'Cr: Creatinine. Đánh giá suy thận mạn hoặc cấp.' },
      { id: 'liver', label: 'Chức năng gan bất thường (Xơ gan hoặc Bilirubin > 2x, AST/ALT > 3x bình thường)', type: 'boolean', tooltip: 'Đánh giá suy chức năng gan.' },
      { id: 'stroke', label: 'Tiền sử đột quỵ', type: 'boolean', tooltip: 'Bất kỳ tiền sử đột quỵ não nào trước đây.' },
      { id: 'bleeding', label: 'Tiền sử chảy máu hoặc cơ địa dễ chảy máu', type: 'boolean', tooltip: 'Bao gồm chảy máu tiêu hóa, thiếu máu hoặc giảm tiểu cầu.' },
      { id: 'inr', label: 'INR không ổn định (thời gian trong ngưỡng điều trị < 60%)', type: 'boolean', tooltip: 'Chỉ áp dụng cho bệnh nhân dùng kháng vitamin K.' },
      { id: 'elderly', label: 'Người già (Tuổi > 65)', type: 'boolean', tooltip: 'Tuổi cao làm tăng nguy cơ chảy máu khi dùng kháng đông.' },
      { id: 'drugs', label: 'Thuốc phối hợp (Kháng tiểu cầu, NSAIDs)', type: 'boolean', tooltip: 'NSAIDs: Thuốc chống viêm không steroid (như Ibuprofen).' },
      { id: 'alcohol', label: 'Uống rượu (≥ 8 đơn vị/tuần)', type: 'boolean', tooltip: '8 đơn vị rượu tương đương khoảng 3-4 lít bia hoặc 1 chai rượu vang.' },
    ],
    calculate: (v) => {
      let score = 0;
      if (v.htn) score += 1;
      if (v.renal) score += 1;
      if (v.liver) score += 1;
      if (v.stroke) score += 1;
      if (v.bleeding) score += 1;
      if (v.inr) score += 1;
      if (v.elderly) score += 1;
      if (v.drugs) score += 1;
      if (v.alcohol) score += 1;

      let interpretation = '';
      let severity: any = 'normal';
      if (score >= 3) {
        interpretation = 'Nguy cơ chảy máu cao. Cần theo dõi sát và kiểm soát yếu tố nguy cơ.';
        severity = 'high';
      } else if (score >= 1) {
        interpretation = 'Nguy cơ chảy máu trung bình.';
        severity = 'medium';
      } else {
        interpretation = 'Nguy cơ chảy máu thấp.';
        severity = 'low';
      }

      return { score, interpretation, severity };
    }
  },
  {
    id: 'child-pugh',
    name: 'Thang điểm Child-Pugh',
    nameEn: 'Child-Pugh Score for Cirrhosis Mortality',
    category: 'Risk Score',
    specialty: 'Gastroenterology',
    description: 'Đánh giá mức độ nghiêm trọng của bệnh gan mạn tính và xơ gan.',
    whenToUse: 'Bệnh nhân xơ gan để tiên lượng tỷ lệ sống còn.',
    clinicalNotes: 'Đánh giá dựa trên 5 thông số: Bilirubin, Albumin, INR, Cổ trướng và Bệnh não gan.',
    nextSteps: 'Child-Pugh A: Tiên lượng tốt. Child-Pugh B: Xem xét ghép gan. Child-Pugh C: Tiên lượng xấu, ưu tiên ghép gan.',
    references: ['Child CG, Turcotte JG. 1964.', 'Pugh RN, et al. Br J Surg. 1973.'],
    tags: ['gan', 'xơ gan', 'tiên lượng', 'liver', 'cirrhosis', 'prognosis'],
    author: 'Child CG & Turcotte JG',
    authorTitle: 'Bác sĩ Ngoại khoa, Đại học Michigan',
    inputs: [
      { id: 'bilirubin', label: 'Bilirubin (mg/dL)', type: 'select', options: [
        { label: '< 2.0', value: 1 },
        { label: '2.0 - 3.0', value: 2 },
        { label: '> 3.0', value: 3 },
      ], tooltip: 'Đánh giá khả năng bài tiết mật của gan.' },
      { id: 'albumin', label: 'Albumin (g/dL)', type: 'select', options: [
        { label: '> 3.5', value: 1 },
        { label: '2.8 - 3.5', value: 2 },
        { label: '< 2.8', value: 3 },
      ], tooltip: 'Đánh giá khả năng tổng hợp protein của gan.' },
      { id: 'inr', label: 'INR', type: 'select', options: [
        { label: '< 1.7', value: 1 },
        { label: '1.7 - 2.3', value: 2 },
        { label: '> 2.3', value: 3 },
      ], tooltip: 'Đánh giá chức năng đông máu (tổng hợp các yếu tố đông máu).' },
      { id: 'ascites', label: 'Cổ trướng (Ascites)', type: 'select', options: [
        { label: 'Không có', value: 1 },
        { label: 'Ít (đáp ứng thuốc lợi tiểu)', value: 2 },
        { label: 'Nhiều (kháng thuốc lợi tiểu)', value: 3 },
      ], tooltip: 'Sự tích tụ dịch trong ổ bụng.' },
      { id: 'encephalopathy', label: 'Bệnh não gan (Encephalopathy)', type: 'select', options: [
        { label: 'Không có', value: 1 },
        { label: 'Độ 1-2', value: 2 },
        { label: 'Độ 3-4', value: 3 },
      ], tooltip: 'Rối loạn chức năng não do suy gan.' },
    ],
    calculate: (v) => {
      const score = (v.bilirubin || 1) + (v.albumin || 1) + (v.inr || 1) + (v.ascites || 1) + (v.encephalopathy || 1);
      
      let interpretation = '';
      let severity: any = 'normal';
      if (score >= 10) { interpretation = 'Child-Pugh C (Nặng). Tỷ lệ sống 1 năm ~45%.'; severity = 'critical'; }
      else if (score >= 7) { interpretation = 'Child-Pugh B (Trung bình). Tỷ lệ sống 1 năm ~80%.'; severity = 'high'; }
      else { interpretation = 'Child-Pugh A (Nhẹ). Tỷ lệ sống 1 năm ~100%.'; severity = 'low'; }

      return { score, interpretation, severity };
    }
  },
  {
    id: 'grace',
    name: 'Thang điểm GRACE',
    nameEn: 'GRACE Risk Score for ACS',
    category: 'Risk Score',
    specialty: 'Cardiology',
    description: 'Dự đoán tỷ lệ tử vong nội viện và trong 6 tháng ở bệnh nhân hội chứng mạch vành cấp (ACS).',
    whenToUse: 'Bệnh nhân nhập viện vì đau thắt ngực không ổn định, NSTEMI hoặc STEMI.',
    clinicalNotes: 'Đánh giá dựa trên tuổi, nhịp tim, huyết áp, creatinine, phân độ Killip, ngừng tim khi nhập viện, thay đổi đoạn ST và men tim.',
    nextSteps: 'Nguy cơ cao: Cân nhắc can thiệp mạch vành sớm.',
    references: ['Granger CB, et al. Arch Intern Med. 2003.'],
    tags: ['mạch vành', 'nhồi máu cơ tim', 'acs', 'stemi', 'nstemi', 'heart'],
    author: 'Granger CB, et al.',
    authorTitle: 'Nhóm nghiên cứu GRACE',
    inputs: [
      { id: 'age', label: 'Tuổi', type: 'number', defaultValue: 60, tooltip: 'Tuổi là yếu tố tiên lượng mạnh trong ACS.' },
      { id: 'hr', label: 'Nhịp tim (lần/phút)', type: 'number', defaultValue: 80, tooltip: 'Nhịp tim lúc nhập viện.' },
      { id: 'sbp', label: 'Huyết áp tâm thu (mmHg)', type: 'number', defaultValue: 120, tooltip: 'Huyết áp thấp gợi ý suy tim hoặc sốc.' },
      { id: 'creatinine', label: 'Creatinine (mg/dL)', type: 'number', defaultValue: 1.0, tooltip: 'Suy thận làm tăng nguy cơ tử vong tim mạch.' },
      { id: 'killip', label: 'Phân độ Killip', type: 'select', options: [
        { label: 'I - Không có suy tim', value: 1 },
        { label: 'II - Rale ẩm, T3', value: 2 },
        { label: 'III - Phù phổi cấp', value: 3 },
        { label: 'IV - Sốc tim', value: 4 },
      ], tooltip: 'Phân loại mức độ suy tim sau nhồi máu cơ tim.' },
      { id: 'arrest', label: 'Ngừng tim khi nhập viện', type: 'boolean', tooltip: 'Bệnh nhân có bị ngừng tim trước khi vào viện không.' },
      { id: 'st_dev', label: 'Thay đổi đoạn ST', type: 'boolean', tooltip: 'Đoạn ST chênh lên hoặc chênh xuống trên điện tâm đồ.' },
      { id: 'enzymes', label: 'Tăng men tim (Troponin)', type: 'boolean', tooltip: 'Dấu hiệu của hoại tử tế bào cơ tim.' },
    ],
    calculate: (v) => {
      // Simplified GRACE calculation logic for demonstration
      // Real GRACE uses complex point systems or regression models
      let points = 0;
      
      const age = v.age || 0;
      if (age >= 80) points += 91;
      else if (age >= 70) points += 75;
      else if (age >= 60) points += 58;
      else if (age >= 50) points += 41;
      else if (age >= 40) points += 25;
      else if (age >= 30) points += 8;

      const hr = v.hr || 0;
      if (hr >= 200) points += 46;
      else if (hr >= 150) points += 38;
      else if (hr >= 110) points += 24;
      else if (hr >= 90) points += 15;
      else if (hr >= 70) points += 9;
      else if (hr >= 50) points += 3;

      const sbp = v.sbp || 0;
      if (sbp < 80) points += 58;
      else if (sbp < 100) points += 53;
      else if (sbp < 120) points += 43;
      else if (sbp < 140) points += 34;
      else if (sbp < 160) points += 24;
      else if (sbp < 200) points += 10;

      const cr = v.creatinine || 0;
      if (cr >= 4.0) points += 28;
      else if (cr >= 2.0) points += 15;
      else if (cr >= 1.2) points += 7;
      else if (cr >= 0.8) points += 4;
      else if (cr >= 0.4) points += 1;

      const killip = v.killip || 1;
      if (killip === 2) points += 20;
      else if (killip === 3) points += 39;
      else if (killip === 4) points += 59;

      if (v.arrest) points += 39;
      if (v.st_dev) points += 28;
      if (v.enzymes) points += 14;

      let interpretation = '';
      let severity: any = 'normal';
      
      // Points to mortality (simplified)
      if (points > 140) { interpretation = 'Nguy cơ cao (> 3% tử vong nội viện)'; severity = 'high'; }
      else if (points > 108) { interpretation = 'Nguy cơ trung bình (1-3% tử vong nội viện)'; severity = 'medium'; }
      else { interpretation = 'Nguy cơ thấp (< 1% tử vong nội viện)'; severity = 'low'; }

      return { score: points, interpretation, severity };
    }
  },
  {
    id: 'timi-ua-nstemi',
    name: 'Thang điểm TIMI (UA/NSTEMI)',
    nameEn: 'TIMI Risk Score for UA/NSTEMI',
    category: 'Risk Score',
    specialty: 'Cardiology',
    description: 'Ước tính nguy cơ tử vong và các biến cố tim mạch ở bệnh nhân đau thắt ngực không ổn định hoặc NSTEMI.',
    whenToUse: 'Bệnh nhân có triệu chứng gợi ý hội chứng mạch vành cấp không ST chênh lên.',
    clinicalNotes: 'Gồm 7 tiêu chuẩn, mỗi tiêu chuẩn 1 điểm.',
    nextSteps: 'Điểm cao (≥ 3): Cân nhắc chiến lược can thiệp sớm.',
    references: ['Antman EM, et al. JAMA. 2000.'],
    tags: ['mạch vành', 'tim mạch', 'timi', 'nstemi', 'ua', 'heart'],
    author: 'Antman EM, et al.',
    authorTitle: 'Nhóm nghiên cứu TIMI',
    inputs: [
      { id: 'age', label: 'Tuổi ≥ 65', type: 'boolean', tooltip: 'Tuổi cao là yếu tố nguy cơ tim mạch quan trọng.' },
      { id: 'risk_factors', label: '≥ 3 yếu tố nguy cơ tim mạch (THA, ĐTĐ, RLLM, Hút thuốc, Tiền sử gia đình)', type: 'boolean', tooltip: 'RLLM: Rối loạn lipid máu. Tiền sử gia đình có người mắc bệnh mạch máu sớm.' },
      { id: 'cad', label: 'Hẹp mạch vành đã biết (≥ 50%)', type: 'boolean', tooltip: 'Đã được chẩn đoán hẹp động mạch vành qua chụp mạch.' },
      { id: 'aspirin', label: 'Dùng Aspirin trong 7 ngày qua', type: 'boolean', tooltip: 'Sử dụng Aspirin gần đây có thể gợi ý bệnh mạch vành tiến triển.' },
      { id: 'angina', label: '≥ 2 cơn đau thắt ngực trong 24 giờ qua', type: 'boolean', tooltip: 'Đau thắt ngực tái phát là dấu hiệu của sự mất ổn định.' },
      { id: 'st_dev', label: 'Thay đổi đoạn ST ≥ 0.5mm', type: 'boolean', tooltip: 'Dấu hiệu thiếu máu cơ tim trên điện tâm đồ.' },
      { id: 'enzymes', label: 'Tăng men tim (Troponin)', type: 'boolean', tooltip: 'Xác nhận có tổn thương cơ tim.' },
    ],
    calculate: (v) => {
      let score = 0;
      if (v.age) score += 1;
      if (v.risk_factors) score += 1;
      if (v.cad) score += 1;
      if (v.aspirin) score += 1;
      if (v.angina) score += 1;
      if (v.st_dev) score += 1;
      if (v.enzymes) score += 1;

      let interpretation = '';
      let severity: any = 'normal';
      if (score >= 5) { interpretation = 'Nguy cơ cao (26-41% biến cố trong 14 ngày)'; severity = 'high'; }
      else if (score >= 3) { interpretation = 'Nguy cơ trung bình (13-20% biến cố trong 14 ngày)'; severity = 'medium'; }
      else { interpretation = 'Nguy cơ thấp (5-8% biến cố trong 14 ngày)'; severity = 'low'; }

      return { score, interpretation, severity };
    }
  },
  {
    id: 'abcd2',
    name: 'Thang điểm ABCD2',
    nameEn: 'ABCD2 Score for TIA Stroke Risk',
    category: 'Risk Score',
    specialty: 'Neurology',
    description: 'Dự đoán nguy cơ đột quỵ trong 2 ngày sau cơn thiếu máu não cục bộ thoáng qua (TIA).',
    whenToUse: 'Bệnh nhân vừa có cơn TIA.',
    clinicalNotes: 'Đánh giá dựa trên Tuổi, Huyết áp, Lâm sàng, Thời gian và Tiểu đường.',
    nextSteps: 'Điểm ≥ 4: Cân nhắc nhập viện để đánh giá và điều trị dự phòng sớm.',
    references: ['Johnston SC, et al. Lancet. 2007.'],
    tags: ['đột quỵ', 'thần kinh', 'tia', 'stroke', 'neurology'],
    author: 'Johnston SC, et al.',
    authorTitle: 'Giáo sư Thần kinh học, UCSF',
    inputs: [
      { id: 'age', label: 'Tuổi ≥ 60', type: 'boolean', tooltip: 'Tuổi cao làm tăng nguy cơ đột quỵ sau TIA.' },
      { id: 'bp', label: 'Huyết áp ≥ 140/90 mmHg', type: 'boolean', tooltip: 'Huyết áp cao lúc nhập viện.' },
      { id: 'clinical', label: 'Triệu chứng lâm sàng', type: 'select', options: [
        { label: 'Yếu nửa người (có hoặc không rối loạn ngôn ngữ)', value: 2 },
        { label: 'Rối loạn ngôn ngữ đơn thuần (không yếu nửa người)', value: 1 },
        { label: 'Triệu chứng khác', value: 0 },
      ], tooltip: 'Yếu nửa người là dấu hiệu có nguy cơ cao nhất.' },
      { id: 'duration', label: 'Thời gian kéo dài triệu chứng', type: 'select', options: [
        { label: '≥ 60 phút', value: 2 },
        { label: '10 - 59 phút', value: 1 },
        { label: '< 10 phút', value: 0 },
      ], tooltip: 'Triệu chứng kéo dài càng lâu, nguy cơ đột quỵ thực sự càng cao.' },
      { id: 'diabetes', label: 'Tiểu đường', type: 'boolean', tooltip: 'Tiền sử đái tháo đường.' },
    ],
    calculate: (v) => {
      let score = 0;
      if (v.age) score += 1;
      if (v.bp) score += 1;
      score += (v.clinical || 0);
      score += (v.duration || 0);
      if (v.diabetes) score += 1;

      let interpretation = '';
      let severity: any = 'normal';
      if (score >= 6) { interpretation = 'Nguy cơ cao (8.1% đột quỵ trong 2 ngày)'; severity = 'high'; }
      else if (score >= 4) { interpretation = 'Nguy cơ trung bình (4.1% đột quỵ trong 2 ngày)'; severity = 'medium'; }
      else { interpretation = 'Nguy cơ thấp (1.0% đột quỵ trong 2 ngày)'; severity = 'low'; }

      return { score, interpretation, severity };
    }
  },
  {
    id: 'centor',
    name: 'Thang điểm Centor',
    nameEn: 'Centor Score for Strep Pharyngitis',
    category: 'Risk Score',
    specialty: 'Infectious Disease',
    description: 'Ước tính khả năng nhiễm liên cầu khuẩn nhóm A ở bệnh nhân đau họng.',
    whenToUse: 'Bệnh nhân đau họng cấp tính.',
    clinicalNotes: 'Tiêu chuẩn gồm: Sốt, không ho, sưng hạch cổ trước, sưng/mủ amidan, và tuổi.',
    nextSteps: '0-1 điểm: Không cần xét nghiệm hay kháng sinh. 2-3 điểm: Cân nhắc làm test nhanh hoặc cấy họng. 4 điểm: Cân nhắc điều trị kháng sinh kinh nghiệm.',
    references: ['Centor RM, et al. Med Decis Making. 1981.'],
    tags: ['tai mũi họng', 'nhiễm trùng', 'đau họng', 'ent', 'infection', 'strep'],
    author: 'Centor RM, et al.',
    authorTitle: 'Giáo sư Y khoa, Đại học Alabama',
    inputs: [
      { id: 'fever', label: 'Tiền sử sốt (> 38°C)', type: 'boolean', tooltip: 'Sốt là dấu hiệu của phản ứng viêm toàn thân.' },
      { id: 'no_cough', label: 'Không ho', type: 'boolean', tooltip: 'Nhiễm liên cầu thường không kèm theo ho (khác với virus).' },
      { id: 'nodes', label: 'Sưng/đau hạch cổ trước', type: 'boolean', tooltip: 'Hạch cổ trước sưng đau gợi ý nhiễm trùng vùng họng.' },
      { id: 'exudate', label: 'Sưng hoặc có mủ amidan', type: 'boolean', tooltip: 'Mủ (giả mạc) trên amidan là dấu hiệu điển hình.' },
      { id: 'age', label: 'Tuổi', type: 'select', options: [
        { label: '3 - 14 tuổi', value: 1 },
        { label: '15 - 44 tuổi', value: 0 },
        { label: '≥ 45 tuổi', value: -1 },
      ], tooltip: 'Trẻ em có tỷ lệ nhiễm liên cầu cao hơn người lớn.' },
    ],
    calculate: (v) => {
      let score = 0;
      if (v.fever) score += 1;
      if (v.no_cough) score += 1;
      if (v.nodes) score += 1;
      if (v.exudate) score += 1;
      score += (v.age || 0);

      let interpretation = '';
      let severity: any = 'normal';
      if (score >= 4) { interpretation = 'Nguy cơ cao (51-53%). Cân nhắc kháng sinh.'; severity = 'high'; }
      else if (score >= 2) { interpretation = 'Nguy cơ trung bình (11-35%). Cân nhắc test nhanh.'; severity = 'medium'; }
      else { interpretation = 'Nguy cơ thấp (< 10%). Không cần kháng sinh.'; severity = 'low'; }

      return { score, interpretation, severity };
    }
  },
  {
    id: 'perc',
    name: 'Tiêu chuẩn PERC',
    nameEn: 'PERC Rule for Pulmonary Embolism',
    category: 'Risk Score',
    specialty: 'Emergency',
    description: 'Loại trừ thuyên tắc phổi (PE) trên lâm sàng mà không cần làm xét nghiệm thêm.',
    whenToUse: 'Bệnh nhân có nguy cơ thấp bị PE trên lâm sàng.',
    clinicalNotes: 'Nếu tất cả 8 tiêu chuẩn đều âm tính, nguy cơ PE < 1.8%.',
    nextSteps: 'Nếu bất kỳ tiêu chuẩn nào dương tính: Không thể loại trừ PE bằng PERC, cần làm thêm D-dimer.',
    references: ['Kline JA, et al. J Thromb Haemost. 2004.'],
    tags: ['thuyên tắc phổi', 'pe', 'cấp cứu', 'pulmonary embolism', 'emergency'],
    author: 'Kline JA, et al.',
    authorTitle: 'Bác sĩ Cấp cứu, Đại học Indiana',
    inputs: [
      { id: 'age', label: 'Tuổi ≥ 50', type: 'boolean', tooltip: 'Tuổi dưới 50 làm giảm nguy cơ PE.' },
      { id: 'hr', label: 'Nhịp tim ≥ 100 lần/phút', type: 'boolean', tooltip: 'Nhịp tim nhanh loại trừ khả năng dùng PERC.' },
      { id: 'o2', label: 'SpO₂ < 95% (khí trời)', type: 'boolean', tooltip: 'Độ bão hòa oxy thấp gợi ý tổn thương phổi.' },
      { id: 'swelling', label: 'Sưng chân một bên', type: 'boolean', tooltip: 'Dấu hiệu của DVT.' },
      { id: 'hemoptysis', label: 'Ho ra máu', type: 'boolean', tooltip: 'Dấu hiệu của nhồi máu phổi.' },
      { id: 'trauma', label: 'Phẫu thuật hoặc chấn thương gần đây (4 tuần)', type: 'boolean', tooltip: 'Yếu tố nguy cơ tăng đông.' },
      { id: 'history', label: 'Tiền sử PE hoặc DVT', type: 'boolean', tooltip: 'Tiền sử thuyên tắc mạch.' },
      { id: 'hormone', label: 'Sử dụng Hormone (Estrogen)', type: 'boolean', tooltip: 'Thuốc tránh thai hoặc liệu pháp thay thế hormone.' },
    ],
    calculate: (v) => {
      const anyPositive = v.age || v.hr || v.o2 || v.swelling || v.hemoptysis || v.trauma || v.history || v.hormone;
      
      let interpretation = '';
      let severity: any = 'normal';
      if (!anyPositive) {
        interpretation = 'PERC âm tính. Nguy cơ PE rất thấp (< 2%). Không cần làm thêm xét nghiệm.';
        severity = 'low';
      } else {
        interpretation = 'PERC dương tính. Không thể loại trừ PE. Cân nhắc làm D-dimer.';
        severity = 'medium';
      }

      return { score: anyPositive ? 'Dương tính' : 'Âm tính', interpretation, severity };
    }
  },
  {
    id: 'ottawa-ankle',
    name: 'Quy tắc cổ chân Ottawa',
    nameEn: 'Ottawa Ankle Rules',
    category: 'Risk Score',
    specialty: 'Emergency',
    description: 'Xác định xem bệnh nhân chấn thương cổ chân có cần chụp X-quang hay không.',
    whenToUse: 'Bệnh nhân chấn thương cổ chân hoặc bàn chân cấp tính.',
    clinicalNotes: 'Giúp giảm tỷ lệ chụp X-quang không cần thiết mà không bỏ sót gãy xương.',
    nextSteps: 'Nếu dương tính: Cần chụp X-quang cổ chân/bàn chân. Nếu âm tính: Không cần chụp X-quang.',
    references: ['Stiell IG, et al. JAMA. 1994.'],
    tags: ['chấn thương', 'x-quang', 'cổ chân', 'trauma', 'orthopedics', 'xray'],
    inputs: [
      { id: 'malleolar_pain', label: 'Đau vùng mắt cá (Malleolar zone)', type: 'boolean', tooltip: 'Đau ở vùng mắt cá trong hoặc mắt cá ngoài.' },
      { id: 'bone_tenderness_lateral', label: 'Ấn đau bờ sau hoặc đỉnh mắt cá ngoài (6cm)', type: 'boolean', tooltip: 'Ấn đau tại xương mác.' },
      { id: 'bone_tenderness_medial', label: 'Ấn đau bờ sau hoặc đỉnh mắt cá trong (6cm)', type: 'boolean', tooltip: 'Ấn đau tại xương chày.' },
      { id: 'weight_bearing', label: 'Không thể chịu lực (đi bộ 4 bước) ngay sau chấn thương và tại phòng cấp cứu', type: 'boolean', tooltip: 'Khả năng đi lại là dấu hiệu quan trọng loại trừ gãy xương.' },
      { id: 'midfoot_pain', label: 'Đau vùng giữa bàn chân (Midfoot zone)', type: 'boolean', tooltip: 'Đau ở vùng xương ghe hoặc nền xương bàn ngón 5.' },
      { id: 'bone_tenderness_base', label: 'Ấn đau nền xương bàn ngón 5', type: 'boolean', tooltip: 'Vị trí thường gặp gãy xương bàn chân.' },
      { id: 'bone_tenderness_navicular', label: 'Ấn đau xương ghe (Navicular)', type: 'boolean', tooltip: 'Vị trí thường gặp gãy xương vùng giữa bàn chân.' },
    ],
    calculate: (v) => {
      const ankleXray = v.malleolar_pain && (v.bone_tenderness_lateral || v.bone_tenderness_medial || v.weight_bearing);
      const footXray = v.midfoot_pain && (v.bone_tenderness_base || v.bone_tenderness_navicular || v.weight_bearing);
      
      let interpretation = '';
      let severity: any = 'normal';
      
      if (ankleXray || footXray) {
        interpretation = `Cần chụp X-quang: ${ankleXray ? 'Cổ chân' : ''} ${footXray ? 'Bàn chân' : ''}`;
        severity = 'medium';
      } else {
        interpretation = 'Không cần chụp X-quang.';
        severity = 'low';
      }

      return { score: (ankleXray || footXray) ? 'Dương tính' : 'Âm tính', interpretation, severity };
    }
  }
];
