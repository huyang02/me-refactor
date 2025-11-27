# Doraemon Pocket - 哆啦A梦的解忧百宝袋

这是一个基于 Spring Boot 3.4.3 和 Spring AI 的智能烦恼解决应用后端项目。

## 项目简介

用户可以向哆啦A梦倾诉烦恼，AI会分析烦恼内容，从百宝袋中推荐最合适的道具，并生成温暖的鼓励话语。

## 技术栈

- **框架**: Spring Boot 3.4.3
- **AI**: Spring AI (支持OpenAI和Ollama)
- **数据库**: MySQL 8.0+
- **ORM**: MyBatis Plus 3.5.10.1
- **构建工具**: Maven
- **JDK**: 17

## 快速开始

### 1. 环境准备

1. 安装 JDK 17
2. 安装 MySQL 8.0+
3. 安装 Maven 3.6+
4. 安装并启动 Ollama (可选，如使用本地模型)

### 2. 数据库初始化

执行 `src/main/resources/sql/schema.sql` 文件创建数据库和表：

```bash
mysql -u root -p < src/main/resources/sql/schema.sql
```

或者在 MySQL 客户端中执行该文件。

### 3. 配置文件

修改 `src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/doraemon_pocket?useUnicode=true&characterEncoding=utf8&useSSL=false&serverTimezone=Asia/Shanghai
    username: root
    password: your_password  # 修改为你的MySQL密码
```

#### 配置AI模型

**方式一：使用OpenAI**

```yaml
spring:
  ai:
    openai:
      api-key: your-openai-api-key  # 设置你的OpenAI API Key
```

或通过环境变量：
```bash
export OPENAI_API_KEY=your-api-key
```

**方式二：使用Ollama本地模型（推荐）**

1. 安装Ollama: https://ollama.ai
2. 拉取模型：
```bash
ollama pull qwen2.5:7b
```

3. 确保配置文件中Ollama配置正确：
```yaml
spring:
  ai:
    ollama:
      base-url: http://localhost:11434
      chat:
        options:
          model: qwen2.5:7b
```

### 4. 启动项目

```bash
mvn spring-boot:run
```

或在IDE中运行 `HeimaAiApplication.java`

### 5. 测试接口

项目启动后，访问 http://localhost:8080

#### 登录/注册
```bash
curl -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "大雄"}'
```

响应示例：
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "token": "eyJhbGci...",
    "user": {
      "id": "u_1",
      "nickname": "大雄",
      "dorayakiCount": 5,
      "role": "user"
    }
  },
  "timestamp": 1701068800123
}
```

#### 提交烦恼
```bash
curl -X POST http://localhost:8080/worries \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer your-token-here" \
  -d '{"content": "被胖虎欺负了，不想去学校"}'
```

## 项目结构

```
src/main/java/com/itheima/ai/
├── config/              # 配置类
├── constants/           # 常量定义（已删除，新项目暂不需要）
├── controller/          # 控制器层
│   ├── AuthController.java       # 认证接口
│   ├── WorryController.java      # 烦恼接口
│   ├── GadgetController.java     # 道具图鉴接口
│   └── ReportController.java     # 周报接口
├── entity/              # 实体类
│   ├── dto/            # 数据传输对象
│   ├── po/             # 持久化对象
│   └── vo/             # 视图对象
├── exception/           # 异常处理
├── mapper/              # MyBatis Mapper
├── service/             # 服务层
│   └── impl/           # 服务实现
└── HeimaAiApplication.java  # 启动类
```

## API文档

### 认证相关

#### 1. 用户登录/注册
- **接口**: `POST /auth/login`
- **请求示例**:
```json
{
  "username": "大雄"
}
```
- **响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "token": "eyJhbGci...",
    "user": {
      "id": "u_1",
      "nickname": "大雄",
      "dorayakiCount": 5,
      "role": "user"
    }
  },
  "timestamp": 1701068800123
}
```

#### 2. 用户登出
- **接口**: `POST /auth/logout`
- **请求头**: `Authorization: Bearer {token}`

---

### 烦恼相关

#### 1. 提交烦恼
- **接口**: `POST /worries`
- **请求头**: `Authorization: Bearer {token}`
- **请求示例**:
```json
{
  "content": "被胖虎欺负了，不想去学校",
  "forceGadgetName": null  // 可选，指定道具名称
}
```
- **响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "recordId": "rec_1",
    "worryContent": "被胖虎欺负了，不想去学校",
    "createTime": "2023-11-27T10:00:00Z",
    "gadget": {
      "name": "空气炮",
      "emoji": "💨",
      "imageUrl": "/uploads/gadgets/air-cannon.png",
      "description": "套在手上喊"砰"就能发射强力空气冲击波。",
      "dialogue": "真是拿你没办法！用空气炮给胖虎点颜色看看！",
      "type": "DEFENSE",
      "color": "bg-red-100"
    }
  }
}
```

#### 2. 更换道具（重新生成）
- **接口**: `POST /worries/{recordId}/regenerate`
- **请求头**: `Authorization: Bearer {token}`
- **响应**: 同提交烦恼接口

#### 3. 获取历史记录
- **接口**: `GET /worries?page=1&pageSize=20&gadgetName=空气炮`
- **请求头**: `Authorization: Bearer {token}`
- **响应示例**:
```json
{
  "code": 200,
  "data": {
    "list": [
      {
        "id": "rec_5002",
        "date": "2023-11-27",
        "worry": "被胖虎欺负了...",
        "gadget": {
          "name": "空气炮",
          "emoji": "💨"
        }
      }
    ],
    "total": 15,
    "page": 1
  }
}
```

#### 4. 删除记录
- **接口**: `DELETE /worries/{recordId}`
- **请求头**: `Authorization: Bearer {token}`

---

### 道具相关

#### 1. 获取已解锁道具图鉴
- **接口**: `GET /gadgets/collection`
- **请求头**: `Authorization: Bearer {token}`
- **响应示例**:
```json
{
  "code": 200,
  "data": {
    "unlockedCount": 12,
    "totalGadgets": 15,
    "gadgets": [
      {
        "name": "任意门",
        "emoji": "🚪",
        "imageUrl": "/uploads/gadgets/anywhere-door.png",
        "description": "去任何你想去的地方。",
        "type": "TRAFFIC",
        "color": "bg-pink-100",
        "firstObtainedAt": "2023-10-01"
      }
    ]
  }
}
```

---

### 文件上传相关

#### 1. 上传道具图片
- **接口**: `POST /upload/gadget-image`
- **请求类型**: `multipart/form-data`
- **请求参数**:
  - `file`: 图片文件（必填，最大10MB）
- **响应示例**:
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "url": "/uploads/gadgets/2025/11/27/abc123def456.png",
    "fileName": "anywhere-door.png",
    "size": "524288"
  }
}
```

#### 2. 批量上传道具图片
- **接口**: `POST /upload/gadget-images`
- **请求类型**: `multipart/form-data`
- **请求参数**:
  - `files`: 多个图片文件
- **响应示例**:
```json
{
  "code": 200,
  "data": {
    "total": 5,
    "successCount": 5,
    "failCount": 0
  }
}
```

#### 3. 删除文件
- **接口**: `DELETE /upload/file?url={fileUrl}`
- **请求参数**:
  - `url`: 图片URL路径

---

### 报告相关

#### 1. 生成成长周报
- **接口**: `POST /reports/weekly`
- **请求头**: `Authorization: Bearer {token}`
- **响应示例**:
```json
{
  "code": 200,
  "data": {
    "reportContent": "本周大雄君的情绪波动较大，主要集中在学习压力上...",
    "generatedAt": "2023-11-27T12:00:00Z"
  }
}
```

## 注意事项

1. 首次运行前必须执行数据库初始化脚本
2. 需要配置AI模型（OpenAI或Ollama）才能正常使用核心功能
3. Token有效期为7天
4. 所有需要认证的接口都需要在Header中携带 `Authorization: Bearer {token}`
5. **道具图片说明**：
   - 道具同时支持 `emoji` 和 `imageUrl` 两种展示方式
   - 前端应优先显示 `imageUrl`，如果为空则显示 `emoji`
   - 图片上传限制：最大10MB，仅支持图片格式
   - 详细使用方法见 `IMAGE_UPLOAD_GUIDE.md`

## 常见问题

### 1. 启动失败：无法连接数据库

检查MySQL是否启动，以及配置文件中的数据库连接信息是否正确。

### 2. AI推荐失败

检查AI模型配置是否正确：
- 如果使用OpenAI，确保API Key有效且有余额
- 如果使用Ollama，确保Ollama服务已启动且模型已下载

### 3. Token无效

Token可能已过期或被登出，请重新登录获取新Token。

## 开发建议

1. 开发环境建议使用Ollama本地模型，避免API调用费用
2. 可以在`application.yml`中调整日志级别来查看详细日志
3. MyBatis Plus已配置SQL日志输出，便于调试

## 后续扩展

- [x] 支持自定义道具图片上传
- [ ] 实现真正的JWT Token验证
- [ ] 添加铜锣烧积分系统
- [ ] 实现语音合成功能(TTS)
- [ ] 添加用户数据统计
- [ ] 实现道具使用次数统计
- [ ] 添加更多道具到数据库
- [ ] 对接云存储服务(OSS)

## 许可证

本项目仅供学习和研究使用。
