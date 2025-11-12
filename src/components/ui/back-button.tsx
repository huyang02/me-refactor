import { useCallback } from "react"

interface BackButtonProps {
  to?: string
  className?: string
}

export function BackButton({ to = "/", className = "" }: BackButtonProps) {
  const handleBack = useCallback(() => {
    // 获取完整的 URL,添加 base 前缀
    const base = import.meta.env.BASE_URL || '/'
    let fullPath = to
    if (base !== '/' && !to.startsWith('http')) {
      fullPath = base.replace(/\/$/, '') + to
    }
    window.location.href = fullPath
  }, [to])

  return (
    <>
      <style>
        {`
          .fancy-back-button {
            background-color: transparent;
            border: 2px solid #000;
            border-radius: 0;
            box-sizing: border-box;
            color: #fff;
            cursor: pointer;
            display: inline-block;
            font-weight: 700;
            letter-spacing: 0.05em;
            margin: 0;
            outline: none;
            overflow: visible;
            padding: 0.6em 1em;
            position: relative;
            text-align: center;
            text-decoration: none;
            text-transform: none;
            transition: all 0.3s ease-in-out;
            user-select: none;
            font-size: 11px;
            position: fixed;
            left: 1.5rem;
            top: 1.5rem;
            z-index: 50;
          }

          .fancy-back-button::before {
            content: " ";
            width: 1.2rem;
            height: 2px;
            background: black;
            top: 50%;
            left: 1em;
            position: absolute;
            transform: translateY(-50%);
            transform-origin: center;
            transition: background 0.3s linear, width 0.3s linear;
          }

          .fancy-back-button .back-text {
            font-size: 1em;
            line-height: 1.33333em;
            padding-left: 1.8em;
            display: block;
            text-align: left;
            transition: all 0.3s ease-in-out;
            text-transform: uppercase;
            text-decoration: none;
            color: black;
          }

          .fancy-back-button .top-key {
            height: 2px;
            width: 1.2rem;
            top: -2px;
            left: 0.5rem;
            position: absolute;
            background: #e8e8e8;
            transition: width 0.5s ease-out, left 0.3s ease-out;
          }

          .fancy-back-button .bottom-key-1 {
            height: 2px;
            width: 1.2rem;
            right: 1.5rem;
            bottom: -2px;
            position: absolute;
            background: #e8e8e8;
            transition: width 0.5s ease-out, right 0.3s ease-out;
          }

          .fancy-back-button .bottom-key-2 {
            height: 2px;
            width: 0.5rem;
            right: 0.5rem;
            bottom: -2px;
            position: absolute;
            background: #e8e8e8;
            transition: width 0.5s ease-out, right 0.3s ease-out;
          }

          .fancy-back-button:hover {
            color: white;
            background: black;
          }

          .fancy-back-button:hover::before {
            width: 0.7rem;
            background: white;
          }

          .fancy-back-button:hover .back-text {
            color: white;
            padding-left: 1.4em;
          }

          .fancy-back-button:hover .top-key {
            left: -2px;
            width: 0px;
          }

          .fancy-back-button:hover .bottom-key-1,
          .fancy-back-button:hover .bottom-key-2 {
            right: 0;
            width: 0;
          }

          /* 添加返回箭头 */
          .fancy-back-button .back-arrow {
            position: absolute;
            left: 0.8em;
            top: 50%;
            transform: translateY(-50%);
            width: 14px;
            height: 14px;
            transition: transform 0.3s ease;
          }

          .fancy-back-button:hover .back-arrow {
            transform: translateY(-50%) translateX(-3px);
          }

          .fancy-back-button .back-arrow::before,
          .fancy-back-button .back-arrow::after {
            content: '';
            position: absolute;
            background: black;
            transition: background 0.3s ease;
          }

          .fancy-back-button:hover .back-arrow::before,
          .fancy-back-button:hover .back-arrow::after {
            background: white;
          }

          .fancy-back-button .back-arrow::before {
            width: 10px;
            height: 2px;
            top: 50%;
            left: 0;
            transform: translateY(-50%);
          }

          .fancy-back-button .back-arrow::after {
            width: 6px;
            height: 2px;
            top: 50%;
            left: 0;
            transform: translateY(-50%) rotate(-45deg);
            transform-origin: left center;
          }
        `}
      </style>

      <button
        onClick={handleBack}
        className={`fancy-back-button ${className}`}
        aria-label="返回"
      >
        <span className="top-key"></span>
        <span className="back-arrow"></span>
        <span className="back-text">Back</span>
        <span className="bottom-key-1"></span>
        <span className="bottom-key-2"></span>
      </button>
    </>
  )
}
