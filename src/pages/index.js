import Head from "next/head";
import { useState } from "react";
import Tesseract from "tesseract.js";
import styles from "@/styles/Home.module.scss";

export default function Home() {
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");
  const [imageUrl, setImageUrl] = useState(null);
  const [copied, setCopied] = useState(false);

  const upload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== "image/png") {
      setMessage("Selecione apenas arquivo PNG");
      event.target.value = "";
      setText("");
      setImageUrl(null);
      return;
    }

    setImageUrl(URL.createObjectURL(file));
    setMessage("Lendo imagem...");

    const result = await Tesseract.recognize(file, "por+eng");

    setText(result.data.text);
    setMessage("");
    setCopied(false);
  };

  const copyText = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);

    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Head>
        <title>Leitor de Imagem</title>
        <link rel="icon" href="/icon.svg" />
      </Head>

      <main className={styles.wrapper}>
        <header className={styles.header}>
          <h2>Leitor de Imagem</h2>
          <input type="file" onChange={upload} />
        </header>

        <section className={styles.content}>
          <div className={styles.imageArea}>
            {imageUrl ? <img src={imageUrl} alt="Imagem" /> : <span>Nenhuma imagem</span>}
          </div>

          <div className={styles.textArea}>
            {message && <p className={styles.loading}>{message}</p>}

            {text && (
              <>
                <button className={styles.copyButton} onClick={copyText}>
                  {copied ? "Copiado!" : "Copiar texto"}
                </button>

                <pre>{text}</pre>
              </>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
