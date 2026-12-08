import { useForm } from 'react-hook-form'
import { PageContainer } from '../components/PageContainer'

// 1. Khai báo kiểu dữ liệu của form (TypeScript)
type LoginInput = {
  email: string
  password: string
}

const inputClass =
  'min-h-11 w-full rounded-sm border border-line bg-bg px-3 py-2 focus-visible:border-accent-strong focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-accent/35 aria-invalid:border-danger'

export function LoginPage() {
  // 2. Khởi tạo React Hook Form (không dùng useState)
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<LoginInput>()

  // 3. Hàm này CHỈ chạy khi các ô nhập đã hợp lệ
  async function onSubmit(data: LoginInput) {
    // Giả lập gọi server mất 0.8 giây
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Ví dụ kiểm tra tài khoản mẫu (chưa có backend ở Ch04)
    if (data.email !== 'admin@dthu.edu.vn' || data.password !== '123456') {
      setError('root', { message: 'Email hoặc mật khẩu không đúng.' })
      return
    }

    // Lưu trạng thái đăng nhập nếu cần
    localStorage.setItem('eduhub-user', data.email)
  }

  return (
    <PageContainer narrow>
      <h1>Đăng nhập</h1>
      <p className="mt-3 mb-8 text-lg text-ink-muted">
        Tài khoản mẫu: <code>admin@dthu.edu.vn</code> / <code>123456</code>
      </p>

      {isSubmitSuccessful && !errors.root ? (
        <div role="status" className="rounded-lg border border-success bg-surface p-6 shadow-md">
          <p className="font-semibold text-success">Đăng nhập thành công!</p>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="grid gap-4 rounded-lg border border-line bg-surface p-6 shadow-md sm:p-8"
        >
          {/* Lỗi chung của cả form (sai tài khoản/mật khẩu) */}
          {errors.root && (
            <p role="alert" className="rounded-sm border border-danger px-3 py-2 text-sm font-semibold text-danger">
              {errors.root.message}
            </p>
          )}

          {/* Ô Email */}
          <div className="grid gap-1">
            <label htmlFor="email" className="font-semibold">
              Email <span className="text-danger">*</span>
            </label>
            <input
              id="email"
              type="email"
              placeholder="mssv@sv.dthu.edu.vn"
              aria-invalid={Boolean(errors.email)}
              className={inputClass}
              {...register('email', {
                required: 'Vui lòng nhập email.',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Email không đúng định dạng.',
                },
              })}
            />
            {errors.email && (
              <small className="text-sm font-semibold text-danger">{errors.email.message}</small>
            )}
          </div>

          {/* Ô Mật khẩu */}
          <div className="grid gap-1">
            <label htmlFor="password" className="font-semibold">
              Mật khẩu <span className="text-danger">*</span>
            </label>
            <input
              id="password"
              type="password"
              aria-invalid={Boolean(errors.password)}
              className={inputClass}
              {...register('password', {
                required: 'Vui lòng nhập mật khẩu.',
                minLength: {
                  value: 6,
                  message: 'Mật khẩu phải có ít nhất 6 ký tự.',
                },
              })}
            />
            {errors.password && (
              <small className="text-sm font-semibold text-danger">{errors.password.message}</small>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-11 items-center justify-center justify-self-start rounded-full bg-primary px-6 py-2 font-semibold text-on-primary transition-colors hover:bg-primary-hover disabled:cursor-wait disabled:opacity-60"
          >
            {isSubmitting ? 'Đang đăng nhập…' : 'Đăng nhập'}
          </button>
        </form>
      )}
    </PageContainer>
  )
}