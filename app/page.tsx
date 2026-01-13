import { MongoClient } from 'mongodb';

export default function Home() {
  // ฟังก์ชันสำหรับบันทึกข้อมูลเข้า MongoDB
  async function addEmployee(formData: FormData) {
    'use server';
    // ใช้ Connection String ของคุณ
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
      console.log("บันทึกสำเร็จ!");
    } finally {
      await client.close();
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-slate-100">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-200">
        <h1 className="text-3xl font-extrabold text-center mb-2 text-indigo-600">Mini Project</h1>
        <p className="text-center text-slate-500 mb-8 font-medium">ระบบลงทะเบียนพนักงานใหม่</p>

        <form action={addEmployee} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <input name="fname" placeholder="ชื่อ" required className="p-3 border rounded-xl bg-slate-50 text-black focus:ring-2 focus:ring-indigo-500 outline-none" />
            <input name="lname" placeholder="นามสกุล" required className="p-3 border rounded-xl bg-slate-50 text-black focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>
          <input name="age" type="number" placeholder="อายุ" required className="p-3 border rounded-xl bg-slate-50 text-black focus:ring-2 focus:ring-indigo-500 outline-none" />
          <input name="pos" placeholder="ตำแหน่งงาน" required className="p-3 border rounded-xl bg-slate-50 text-black focus:ring-2 focus:ring-indigo-500 outline-none" />
          <input name="sal" type="number" placeholder="เงินเดือน" required className="p-3 border rounded-xl bg-slate-50 text-black focus:ring-2 focus:ring-indigo-500 outline-none" />

          <button type="submit" className="mt-4 bg-indigo-600 text-white p-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg active:scale-95">
            บันทึกข้อมูลพนักงาน
          </button>
        </form>
      </div>
    </main>
  );
}