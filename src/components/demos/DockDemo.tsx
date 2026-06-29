import { Dock, DockIcon } from "@/components/ui/dock"
import { Icons } from "@/components/icons"
import blogIcon from "@/assets/Icon/BlogIcon.gif"

export function DockDemo() {

  const handlePhoneClick = () => {
    const phoneNumber = "18115688557" // 替换成你的电话号码
    navigator.clipboard.writeText(phoneNumber)
      .then(() => {
        // 原生浏览器提示（无依赖）
        const tempDiv = document.createElement('div');
        tempDiv.textContent = `已复制电话: ${phoneNumber}`;
        tempDiv.style.position = 'fixed';
        tempDiv.style.bottom = '20px';
        tempDiv.style.left = '50%';
        tempDiv.style.transform = 'translateX(-50%)';
        tempDiv.style.padding = '8px 16px';
        tempDiv.style.backgroundColor = 'rgba(0,0,0,0.8)';
        tempDiv.style.color = 'white';
        tempDiv.style.borderRadius = '4px';
        tempDiv.style.zIndex = '9999';
        document.body.appendChild(tempDiv);

        // 3秒后自动消失
        setTimeout(() => {
          tempDiv.style.opacity = '0';
          tempDiv.style.transition = 'opacity 0.3s';
          setTimeout(() => tempDiv.remove(), 300);
        }, 3000);
      })
      .catch(err => {
        alert("复制失败，请手动复制");
        console.error("复制失败:", err);
      })
  }

  // 邮件点击跳转邮件客户端
  const handleEmailClick = () => {

    // 尝试打开邮件客户端
    window.location.href = 'https://mail.qq.com/cgi-bin/loginpage?uin=501543470'
  }

  // 博客点击跳转链接
  const handleBlogClick = () => {
    window.open("https://blog.young04.top", "_blank") // 博客地址
  }

  // GitHub点击跳转
  const handleGithubClick = () => {
    window.open("https://gitee.com/young-h", "_blank") // 替换成你的Gitee地址
  }

  // X点击跳转
  const handleXClick = () => {
    window.open("https://x.com/@hyng519355", "_blank") // 替换成你的X地址
  }

  return (
    <div className="relative">
      <Dock iconMagnification={60} iconDistance={100}>
        <DockIcon className="bg-black/10 dark:bg-white/10"
          onClick={handlePhoneClick}>
          <Icons.phone className="size-full" />
        </DockIcon>
        <DockIcon className="bg-black/10 dark:bg-white/10"
          onClick={handleEmailClick}>
          <Icons.email className="size-full" />
        </DockIcon>


        <DockIcon
          className="relative group cursor-pointer bg-white dark:bg-white"
          onClick={handleBlogClick}
        >
          <img src={blogIcon} alt="博客" className="size-full object-contain" />
          <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-full mt-[-6px] text-xs px-2.5 py-1.5 rounded-md bg-black/90 dark:bg-white/90 text-white dark:text-black whitespace-nowrap opacity-0 invisible scale-90 group-hover:opacity-100 group-hover:visible group-hover:scale-100 transition-all duration-300 ease-out shadow-md">
            博客
          </span>
        </DockIcon>


        <DockIcon className="bg-black/10 dark:bg-white/10"
          onClick={handleGithubClick}>
          <Icons.gitHub className="size-full" />
        </DockIcon>
        <DockIcon className="bg-black/10 dark:bg-white/10"
          onClick={handleXClick}>
          <Icons.x className="size-full" />
        </DockIcon>
      </Dock>
    </div>
  )
}
