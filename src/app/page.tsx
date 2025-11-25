// src/app/page.tsx
import { fetchUsers } from '@/lib/api/users';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const users = await fetchUsers();

  return (
    <main
      style={{
        maxWidth: '720px',
        margin: '40px auto',
        padding: '0 16px',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
      }}
    >
      <h1
        style={{
          fontSize: '28px',
          fontWeight: 700,
          marginBottom: '16px',
        }}
      >
        My Users
      </h1>

      <p style={{ marginBottom: '24px', color: '#555' }}>
        백엔드에서 불러온 유저 목록입니다.
      </p>

      {users.length === 0 ? (
        <p>아직 등록된 유저가 없습니다.</p>
      ) : (
        <ul
          style={{
            listStyle: 'none',
            padding: 0,
            margin: 0,
            border: '1px solid #ddd',
            borderRadius: '8px',
          }}
        >
          {users.map((user) => (
            <li
              key={user.id}
              style={{
                padding: '12px 16px',
                borderBottom: '1px solid #eee',
              }}
            >
              <div style={{ fontWeight: 600 }}>{user.name}</div>
              <div style={{ fontSize: '13px', color: '#666' }}>
                {user.email}
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
