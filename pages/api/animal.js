import fs from "fs";
import path from "path";

export default function handler(req, res) {
  const filePath = path.join(process.cwd(), "data", "animals.json");

  if (req.method === "POST") {
    const { name, age, breed } = req.body;

    // Читаем существующие данные
    const fileData = fs.readFileSync(filePath, "utf-8");
    const animals = JSON.parse(fileData);

    // Добавляем новое животное
    const newAnimal = { name, age, breed };
    animals.push(newAnimal);

    // Записываем обратно в файл
    fs.writeFileSync(filePath, JSON.stringify(animals, null, 2));

    return res.status(200).json({
      message: "Анкета сохранена!",
      animal: newAnimal
    });
  }

  if (req.method === "GET") {
    const fileData = fs.readFileSync(filePath, "utf-8");
    const animals = JSON.parse(fileData);

    return res.status(200).json(animals);
  }

  res.status(405).json({ message: "Метод не разрешён" });
}