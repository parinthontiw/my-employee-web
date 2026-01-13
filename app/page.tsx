import { MongoClient } from 'mongodb';

export default function Home() {
  async function addEmployee(formData: FormData) {
    'use server';
    const uri = "mongodb+srv://parinthonth_db_user:KzyqM6Od7QL2ABie@test1.xdz6wsl.mongodb.net/";
    const client = new MongoClient(uri);

    try {
      await client.connect();
      const db = client.db('StoreDB');
      const employees = db.collection('employees');

      await employees.insertOne({
        first_name: formData.get('fname'),
        last_name: formData.get('lname'),
        age: Number(formData.get('age')),
        position: formData.get('pos'),
        salary: Number(formData.get('sal')),
        date: new Date()
      });
      console.log("บันทึกสำเร็จ! ✨");
    } finally {
      await client.close();
    }
  }

  return (
    // ปรับพื้นหลังเป็นไล่สีพาสเทลชมพู-ม่วงอ่อน
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100">

      {/* เพิ่มความโค้งมนของขอบ (rounded-3xl) และเงาที่ฟุ้งกระจาย */}
      <div className="bg-white/80 backdrop-blur-sm p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(255,182,193,0.3)] w-full max-w-md border-4 border-white">

        {/* หัวข้อใส่ Emoji และเปลี่ยนสีเป็นชมพูโรสโกลด์ */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-rose-400 mb-2 tracking-tight">
            ✨ Mini Project ✨
          </h1>
          <p className="text-purple-400 font-medium bg-purple-50 py-1 px-4 rounded-full inline-block">
            🎀 ระบบลงทะเบียนพนักงานใหม่ 🎀
          </p>
        </div>

        <form action={addEmployee} className="flex flex-col gap-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <span className="ml-2 text-xs font-bold text-rose-300">ชื่อ</span>
              <input name="fname" placeholder="น้องทิว" required
                className="p-4 border-2 border-pink-50 rounded-2xl bg-white/50 text-gray-600 focus:border-rose-300 focus:ring-4 focus:ring-rose-100 outline-none transition-all placeholder:text-gray-300" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="ml-2 text-xs font-bold text-rose-300">นามสกุล</span>
              <input name="lname" placeholder="หำใหญ่" required
                className="p-4 border-2 border-pink-50 rounded-2xl bg-white/50 text-gray-600 focus:border-rose-300 focus:ring-4 focus:ring-rose-100 outline-none transition-all placeholder:text-gray-300" />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="ml-2 text-xs font-bold text-rose-300">อายุ</span>
            <input name="age" type="number" placeholder="20" required
              className="p-4 border-2 border-pink-50 rounded-2xl bg-white/50 text-gray-600 focus:border-rose-300 focus:ring-4 focus:ring-rose-100 outline-none transition-all" />
          </div>

          <div className="flex flex-col gap-1">
            <span className="ml-2 text-xs font-bold text-rose-300">ตำแหน่ง</span>
            <input name="pos" placeholder="คนมาดประจำบ้านโพธิ์" required
              className="p-4 border-2 border-pink-50 rounded-2xl bg-white/50 text-gray-600 focus:border-rose-300 focus:ring-4 focus:ring-rose-100 outline-none transition-all" />
          </div>

          <div className="flex flex-col gap-1">
            <span className="ml-2 text-xs font-bold text-rose-300">เงินเดือน</span>
            <input name="sal" type="number" placeholder="999" required
              className="p-4 border-2 border-pink-50 rounded-2xl bg-white/50 text-gray-600 focus:border-rose-300 focus:ring-4 focus:ring-rose-100 outline-none transition-all" />
          </div>

          {/* ปุ่มบันทึกเปลี่ยนเป็นสีชมพูไล่เฉด และมี Effect ลอยตัวเมื่อเอาเมาส์ไปวาง */}
          <button type="submit"
            className="mt-4 bg-gradient-to-r from-rose-400 to-pink-400 text-white p-5 rounded-2xl font-black text-lg shadow-[0_10px_20px_rgba(251,113,133,0.4)] hover:shadow-[0_15px_30px_rgba(251,113,133,0.6)] hover:-translate-y-1 active:scale-95 transition-all">
            บันทึกข้อมูล ✨
          </button>
        </form>

        <p className="text-center text-[10px] text-rose-200 mt-6 tracking-widest uppercase font-bold">
          อ้ายทิวคนหล่อ
        </p>
      </div>
    </main>
  );
}