export const swaggerPaths = {
  '/api/tasks': {
    post: {
      summary: 'Membuat task baru',
      tags: ['Tasks'],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['title'],
              properties: {
                title: { type: 'string', example: 'Prepare Invoice' },
                description: { type: 'string', example: 'Draft client invoice' },
              },
            },
          },
        },
      },
      responses: {
        201: { description: 'Task berhasil dibuat' },
        400: { description: 'Title wajib diisi' },
      },
    },
    get: {
      summary: 'Mengambil semua daftar task',
      tags: ['Tasks'],
      responses: {
        200: { description: 'Berhasil mendapatkan list task' },
      },
    },
  },
  '/api/tasks/{id}/status': {
    put: {
      summary: 'Mengubah status task & memicu audit log',
      tags: ['Tasks'],
      parameters: [
        {
          in: 'path',
          name: 'id',
          required: true,
          schema: { type: 'string' },
          description: 'ID dari task yang akan diubah',
        },
      ],
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['status', 'actor'],
              properties: {
                status: { type: 'string', enum: ['to_do', 'pending', 'in_progress', 'done'], example: 'pending' },
                actor: { type: 'string', example: 'john.doe' },
              },
            },
          },
        },
      },
      responses: {
        200: { description: 'Status berhasil diperbarui' },
        400: { description: 'Validasi alur status gagal' },
      },
    },
  },
  '/api/tasks/{id}': {
    delete: {
      summary: 'Menghapus task berdasarkan ID',
      tags: ['Tasks'],
      parameters: [
        {
          in: 'path',
          name: 'id',
          required: true,
          schema: { type: 'string' },
        },
      ],
      responses: {
        200: { description: 'Task berhasil dihapus' },
        404: { description: 'Task tidak ditemukan' },
      },
    },
  },
  '/api/tasks/{taskId}/audit-logs': {
    get: {
      summary: 'Melihat riwayat perubahan status (audit log) per task',
      tags: ['Audit Logs'],
      parameters: [
        {
          in: 'path',
          name: 'taskId',
          required: true,
          schema: { type: 'string' },
        },
      ],
      responses: {
        200: { description: 'Daftar audit log kronologis' },
      },
    },
  },
};