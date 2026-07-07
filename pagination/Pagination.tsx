import styles from "../styles/pagination.module.css";

interface Props {
  page: number;
  pageSize: number;
  total: number;

  onChange: (page: number) => void;
}

export default function Pagination({ page, pageSize, total, onChange }: Props) {
  const totalPages = Math.ceil(total / pageSize);

  if (totalPages <= 1) return null;

  return (
    <div className={styles.pagination}>
      <button disabled={page === 1} onClick={() => onChange(page - 1)}>
        Previous
      </button>

      {Array.from({ length: totalPages }).map((_, index) => {
        const current = index + 1;

        return (
          <button
            key={current}
            className={`${styles.button} ${
              current === page ? styles.active : ""
            }`}
            onClick={() => onChange(current)}
          >
            {current}
          </button>
        );
      })}

      <button disabled={page === totalPages} onClick={() => onChange(page + 1)}>
        Next
      </button>
    </div>
  );
}
