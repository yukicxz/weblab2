import { useState, useEffect } from 'react';
import styles from '../styles/Home.module.css'

export default function AnimalForm() {
    const [formData, setFormData] = useState({
        name: "",
        age: "",
        breed: ""
    });

    const [message, setMessage] = useState("");
    const [animals, setAnimals] = useState([]);

    // 🔹 Загружаем существующие анкеты
    useEffect(() => {
        fetch('/api/animal')
            .then(res => res.json())
            .then(data => setAnimals(data));
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await fetch('/api/animal', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        const data = await response.json();
        setMessage(data.message);

        // 🔹 Добавляем новую анкету в список
        setAnimals(prev => [...prev, data.animal]);

        // 🔹 Очищаем форму
        setFormData({
            name: "",
            age: "",
            breed: ""
        });
    };

    return (
        <div className={`${styles.container} ${styles.centerPage}`}>
            <div className={styles.card}>
                <h1>Анкета животного</h1>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Кличка"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="age"
                        placeholder="Возраст"
                        value={formData.age}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="breed"
                        placeholder="Порода"
                        value={formData.breed}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit" className={styles.button}>
                        Отправить
                    </button>
                </form>

                {message && <p>{message}</p>}

                {/* 🔹 Вывод существующих анкет */}
                <div style={{ marginTop: "30px", width: "100%" }}>
                    <h2>Существующие анкеты</h2>

                    {animals.length === 0 && <p>Анкет пока нет</p>}

                    {animals.map((animal, index) => (
                        <div
                            key={index}
                            style={{
                                background: "rgba(255,255,255,0.2)",
                                padding: "15px",
                                borderRadius: "10px",
                                marginTop: "10px",
                                color: "white"
                            }}
                        >
                            <p><b>Кличка:</b> {animal.name}</p>
                            <p><b>Возраст:</b> {animal.age}</p>
                            <p><b>Порода:</b> {animal.breed}</p>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    );
}