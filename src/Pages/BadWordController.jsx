// src/components/BadWordController.jsx
import React, { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setBannedWords,
  addBannedWord,
  removeBannedWord,
} from "../store/bannedWordsSlice";
import { useNavigate } from "react-router-dom";         // ← добавили
import "../Styles/BadWordController.css";

const API_ROOT = "http://localhost:8080/api/banned-words";

export default function BadWordController() {
  const dispatch   = useDispatch();
  const navigate   = useNavigate();                     // ← создаём navigate
  const bannedWords = useSelector((s) => s.bannedWords.bannedWords);

  const [newWord, setNewWord] = useState("");
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");
  const [success, setSuccess] = useState("");

  /* ───────────── load once ───────────── */
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(API_ROOT);
        if (!res.ok) throw new Error("Ошибка при загрузке данных");
        const data = await res.json();
        dispatch(setBannedWords(data));
      } catch (e) {
        setError((e).message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [dispatch]);

  /* ───────────── helper: sync after POST/DELETE ───────────── */
  const refresh = useCallback(async () => {
    try {
      const res = await fetch(API_ROOT);
      if (res.ok) {
        const data = await res.json();
        dispatch(setBannedWords(data));
      }
    } catch {/* игнорируем */}
  }, [dispatch]);

  /* ───────────── add word ───────────── */
  const handleAdd = async () => {
    const word = newWord.trim();
    if (!word) return alert("Введите слово");

    try {
      const res = await fetch(API_ROOT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word }),
      });
      if (!res.ok) throw new Error("Ошибка при добавлении слова");

      const saved = await res.json();
      dispatch(addBannedWord(saved));           // мгновенный показ
      setNewWord("");
      setSuccess(`«${word}» добавлено`);
      setError("");
      await refresh();                          // подтягиваем «правду»
    } catch (e) {
      setError((e).message);
    }
  };

  /* ───────────── delete word ───────────── */
  const handleDelete = async (id) => {
    if (!window.confirm(`Удалить слово #${id}?`)) return;
    try {
      const res = await fetch(`${API_ROOT}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Ошибка при удалении слова");

      dispatch(removeBannedWord(id));
      setSuccess(`Слово #${id} удалено`);
      setError("");
      await refresh();
    } catch (e) {
      setError((e).message);
    }
  };

  /* ───────────── UI ───────────── */
  return (
    <div className="badword-page">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Назад
      </button>

      <h1>Управление запрещёнными словами</h1>

      {success && <div className="success-message">{success}</div>}
      {error   && <div className="error-message">Ошибка: {error}</div>}

      <div className="input-section">
        <input
          type="text"
          value={newWord}
          onChange={(e) => setNewWord(e.target.value)}
          placeholder="Введите запрещённое слово"
        />
        <button className="button-bad" onClick={handleAdd}>Добавить слово</button>
      </div>

      {loading ? (
        <div>Загрузка...</div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Запрещённое слово</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {bannedWords.length === 0 ? (
              <tr>
                <td colSpan="3">Нет запрещённых слов</td>
              </tr>
            ) : (
              bannedWords.map(({ id, word }) => (
                <tr key={id}>
                  <td>{id}</td>
                  <td>{word}</td>
                  <td>
                    <button onClick={() => handleDelete(id)}>Удалить</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
