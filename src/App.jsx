import { useState, useEffect } from "react";

function App() {
  const [logs, setLogs] = useState([]);
  const [form, setForm] = useState({
    exercise: "",
    weight: "",
    reps: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };  

  const addLog = () => {
    if (!form.exercise || !form.weight || form.reps === "" || Number(form.weight) <= 0) {
      alert("すべての項目を正しく入力してください");
      return;
    }

    const newLog = {
      ...form,
      date: new Date().toLocaleString()
    };

    setLogs([...logs, newLog]);
    setForm({ exercise: "", weight: "", reps: "" });
  };

  const handleDelete = (index) => {
    const newLogs = logs.filter((_, i) => i !== index);
    setLogs(newLogs);
  };

  const totalVolume = logs.reduce(
    (sum, log) => sum + Number(log.weight) * Number(log.reps),
    0
  );

  useEffect(() => {
    const storedLogs = localStorage.getItem("trainingLogs");
    if (storedLogs) {
      setLogs(JSON.parse(storedLogs));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("trainingLogs", JSON.stringify(logs));
  }, [logs]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>筋トレ記録アプリ</h1>

      <select name="exercise" value={form.exercise} onChange={handleChange}>
        <option value="">種目を選択</option>
        <option value="ベンチプレス">ベンチプレス</option>
        <option value="スクワット">スクワット</option>
        <option value="デッドリフト">デッドリフト</option>
        <option value="ショルダープレス">ショルダープレス</option>
        <option value="ラットプルダウン">ラットプルダウン</option>
      </select>

      <input
        name="weight"
        type="number"
        placeholder="重量 (kg)"
        value={form.weight}
        onChange={handleChange}
        inputMode="numeric"
        onKeyDown={(e) => {
          if (["e", "E", "+", "-"].includes(e.key)) e.preventDefault();
        }}
      />

      <input
        name="reps"
        type="number"
        placeholder="回数"
        value={form.reps}
        onChange={handleChange}
        inputMode="numeric"
        onKeyDown={(e) => {
          if (["e", "E", "+", "-"].includes(e.key)) e.preventDefault();
        }}
      />

      <button onClick={addLog}>記録</button>

      <h3>合計ボリューム: {totalVolume} kg</h3>

      <ul>
        {logs.map((log, i) => (
          <li key={i}>
            {log.exercise} - {log.weight}kg x {log.reps}回（{log.date}）
            <button onClick={() => handleDelete(i)}>削除</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
