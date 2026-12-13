export default function MaterialsPage() {
  return (
    <>
      <h1>Матеріали</h1>
      <p className="intro">Відкрийте інструкцію, яка потрібна для роботи з Nexia.</p>
      <div className="guides">
        <details>
          <summary>Локальний запуск</summary>
          <div className="guide-content">
            <p>Установіть Node.js 24 LTS. У папці з файлом package.json виконайте ці команди по черзі.</p>
            <pre><code>npm ci</code>{'\n'}<code>npm run dev</code></pre>
            <p>Відкрийте адресу Local, яку покаже Vite. Сервер можна зупинити сполученням Ctrl+C.</p>
          </div>
        </details>
        <details>
          <summary>Структура проєкту</summary>
          <div className="guide-content">
            <p>У <code>src/pages/</code> містяться сторінки. Спільну шапку й нижню частину сторінки винесено в <code>src/components/</code>.</p>
            <p>Щоб змінити назву пункту меню, відредагуйте <code>src/navigation.ts</code>. Щоб змінити відступи або кольори, відкрийте <code>src/index.css</code>.</p>
          </div>
        </details>
        <details>
          <summary>Збірка та перегляд</summary>
          <div className="guide-content">
            <p>Перевірте код, зберіть файли у <code>dist/</code> і запустіть локальний перегляд збірки.</p>
            <pre><code>{'npm run lint\nnpm run build\nnpm run preview'}</code></pre>
            <p>Перейдіть за адресою, яку виведе остання команда.</p>
          </div>
        </details>
      </div>
    </>
  )
}
