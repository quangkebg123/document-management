"use client";

import { useEffect, useState } from "react";
import styles from "./ListToolbar.module.css";

export interface FilterState {
  keyword: string;
  status: string;
  category: string;
}

interface Props {
  value: FilterState;
  onChange: (value: FilterState) => void;

  categories: {
    label: string;
    value: string;
  }[];
}

export default function ListToolbar({ value, onChange, categories }: Props) {
  const [keyword, setKeyword] = useState(value.keyword);

  useEffect(() => {
    const timer = setTimeout(() => {
      onChange({
        ...value,
        keyword,
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [keyword]);

  return (
    <div className={styles.toolbar}>
      <input
        className={styles.search}
        placeholder="Search title or code..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <select
        className={styles.selectBox}
        value={value.status}
        onChange={(e) =>
          onChange({
            ...value,
            status: e.target.value,
          })
        }
      >
        <option value="">All Status</option>
        <option value="ACTIVE">Active</option>
        <option value="INACTIVE">Inactive</option>
      </select>

      <select
        className={styles.selectBox}
        value={value.category}
        onChange={(e) =>
          onChange({
            ...value,
            category: e.target.value,
          })
        }
      >
        <option value="">All Category</option>

        {categories.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}
