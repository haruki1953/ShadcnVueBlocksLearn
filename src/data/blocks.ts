export type BlockGroupId = 'dashboard' | 'products' | 'login' | 'signup' | 'otp' | 'sidebar'

export interface BlockMeta {
  name: string
  title: string
  description: string
  group: BlockGroupId
  fileCount: number
  components: string[]
}

export interface BlockGroup {
  id: BlockGroupId
  title: string
  subtitle: string
  description: string
  code: string
  blocks: BlockMeta[]
}

type BlockInput = Omit<BlockMeta, 'group'>

function defineGroup(
  id: BlockGroupId,
  title: string,
  subtitle: string,
  description: string,
  code: string,
  inputs: BlockInput[],
): BlockGroup {
  return {
    id,
    title,
    subtitle,
    description,
    code,
    blocks: inputs.map(input => ({ ...input, group: id })),
  }
}

export const blockGroups: BlockGroup[] = [
  defineGroup(
    'dashboard',
    'Dashboard',
    'Overview',
    '带可折叠侧栏、指标卡、交互面积图与可拖拽数据表的完整后台首页。',
    '01',
    [
      {
        name: 'dashboard-01',
        title: 'Dashboard 01',
        description: '后台仪表盘：可折叠侧栏 + 指标卡 + 交互面积图 + 数据表（筛选、分页、行拖拽）。',
        fileCount: 13,
        components: ['sidebar', 'card', 'chart', 'table', 'select', 'tabs', 'checkbox', 'dropdown-menu', 'avatar'],
      },
    ],
  ),
  defineGroup(
    'products',
    'Products',
    'Catalog',
    '商品管理列表：标签页、分类 / 价格 / 状态筛选、行选择、操作菜单与分页。',
    '02',
    [
      {
        name: 'products-01',
        title: 'Products 01',
        description: '产品列表页：All Products / In Stock / Low Stock / Archived 分页表格，带筛选、行选择与操作菜单。',
        fileCount: 2,
        components: ['table', 'tabs', 'pagination', 'select', 'checkbox', 'dropdown-menu', 'badge', 'button'],
      },
    ],
  ),
  defineGroup(
    'login',
    'Login',
    'Authentication',
    '5 种登录页布局：居中卡片、左右分栏、第三方登录、双栏卡片与极简表单。',
    '03',
    [
      {
        name: 'login-01',
        title: 'Login 01',
        description: '居中卡片式登录表单：邮箱、密码、忘记密码、登录与 Google 按钮。',
        fileCount: 2,
        components: ['card', 'field', 'input', 'button'],
      },
      {
        name: 'login-02',
        title: 'Login 02',
        description: '左右分栏登录页：左侧品牌与表单，右侧大幅占位图。',
        fileCount: 2,
        components: ['field', 'input', 'button'],
      },
      {
        name: 'login-03',
        title: 'Login 03',
        description: '浅灰底 + 品牌 Logo + 居中卡片，含 Apple / Google 第三方登录。',
        fileCount: 2,
        components: ['card', 'field', 'input', 'button'],
      },
      {
        name: 'login-04',
        title: 'Login 04',
        description: '桌面端左右双栏卡片（表单 + 图片），移动端自动收为单列。',
        fileCount: 2,
        components: ['card', 'field', 'input', 'button'],
      },
      {
        name: 'login-05',
        title: 'Login 05',
        description: '无卡片极简居中表单：品牌 Logo + 邮箱登录 + Apple / Google 按钮。',
        fileCount: 2,
        components: ['field', 'input', 'button'],
      },
    ],
  ),
  defineGroup(
    'signup',
    'Signup',
    'Authentication',
    '5 种注册页布局，与登录页的 5 种视觉结构一一对应。',
    '04',
    [
      {
        name: 'signup-01',
        title: 'Signup 01',
        description: '居中卡片式注册表单：姓名、邮箱、密码与确认密码。',
        fileCount: 2,
        components: ['card', 'field', 'input', 'button'],
      },
      {
        name: 'signup-02',
        title: 'Signup 02',
        description: '左右分栏注册页：左侧品牌与表单，右侧大幅占位图。',
        fileCount: 2,
        components: ['field', 'input', 'button'],
      },
      {
        name: 'signup-03',
        title: 'Signup 03',
        description: '浅灰底 + 品牌 Logo + 居中卡片注册，含姓名、邮箱与密码确认。',
        fileCount: 2,
        components: ['card', 'field', 'input', 'button'],
      },
      {
        name: 'signup-04',
        title: 'Signup 04',
        description: '桌面端左右双栏卡片注册，移动端自动收为单列。',
        fileCount: 2,
        components: ['card', 'field', 'input', 'button'],
      },
      {
        name: 'signup-05',
        title: 'Signup 05',
        description: '无卡片极简居中注册 + Apple / Google 第三方注册按钮。',
        fileCount: 2,
        components: ['field', 'input', 'button'],
      },
    ],
  ),
  defineGroup(
    'otp',
    'OTP',
    'Verification',
    '5 种一次性验证码页：6 位 OTP 输入、分隔分组与不同的页面骨架。',
    '05',
    [
      {
        name: 'otp-01',
        title: 'OTP 01',
        description: '居中卡片 + 6 位验证码输入，带重新发送与返回登录入口。',
        fileCount: 2,
        components: ['card', 'field', 'input-otp', 'button'],
      },
      {
        name: 'otp-02',
        title: 'OTP 02',
        description: '左表单 + 右大图分栏 OTP 页，验证码按 2-2-2 分组。',
        fileCount: 2,
        components: ['field', 'input-otp', 'button'],
      },
      {
        name: 'otp-03',
        title: 'OTP 03',
        description: '浅灰底 + 品牌 Logo + 居中卡片 OTP。',
        fileCount: 2,
        components: ['card', 'field', 'input-otp', 'button'],
      },
      {
        name: 'otp-04',
        title: 'OTP 04',
        description: '桌面端左右双栏卡片 OTP，移动端自动收为单列。',
        fileCount: 2,
        components: ['card', 'field', 'input-otp', 'button'],
      },
      {
        name: 'otp-05',
        title: 'OTP 05',
        description: '无卡片极简居中 OTP + Apple / Google 按钮。',
        fileCount: 2,
        components: ['field', 'input-otp', 'button'],
      },
    ],
  ),
  defineGroup(
    'sidebar',
    'Sidebar',
    'Application Shells',
    '17 种侧栏形态：文档目录、悬浮 / inset / 图标折叠、团队切换、日历、设置对话框与左右双栏。',
    '06',
    [
      {
        name: 'sidebar-01',
        title: 'Sidebar 01',
        description: '基础文档侧栏：版本切换 + 搜索框 + 文档目录。',
        fileCount: 4,
        components: ['sidebar', 'breadcrumb', 'dropdown-menu', 'label', 'separator'],
      },
      {
        name: 'sidebar-02',
        title: 'Sidebar 02',
        description: '可折叠分组的文档侧栏：rotate 折叠 + 版本切换 + 搜索。',
        fileCount: 4,
        components: ['sidebar', 'collapsible', 'breadcrumb', 'dropdown-menu', 'label'],
      },
      {
        name: 'sidebar-03',
        title: 'Sidebar 03',
        description: '极简文档侧栏：只保留版本切换与文档目录。',
        fileCount: 2,
        components: ['sidebar', 'breadcrumb', 'separator'],
      },
      {
        name: 'sidebar-04',
        title: 'Sidebar 04',
        description: '悬浮风格侧栏（variant="floating"），与应用内容保持呼吸感。',
        fileCount: 2,
        components: ['sidebar', 'breadcrumb', 'separator'],
      },
      {
        name: 'sidebar-05',
        title: 'Sidebar 05',
        description: '可收起为 offcanvas 的侧栏：collapsible="hidden" + 搜索。',
        fileCount: 3,
        components: ['sidebar', 'collapsible', 'breadcrumb', 'label'],
      },
      {
        name: 'sidebar-06',
        title: 'Sidebar 06',
        description: '带订阅表单（SidebarOptInForm）的侧栏。',
        fileCount: 4,
        components: ['sidebar', 'card', 'button', 'dropdown-menu', 'separator'],
      },
      {
        name: 'sidebar-07',
        title: 'Sidebar 07',
        description: '团队切换 + 项目列表 + 用户菜单，可折叠为图标（collapsible="icon"）。',
        fileCount: 6,
        components: ['sidebar', 'collapsible', 'avatar', 'dropdown-menu', 'breadcrumb'],
      },
      {
        name: 'sidebar-08',
        title: 'Sidebar 08',
        description: 'inset 风格侧栏（variant="inset"）+ 企业切换 + 项目 / 二级导航 / 用户菜单。',
        fileCount: 6,
        components: ['sidebar', 'collapsible', 'avatar', 'dropdown-menu', 'breadcrumb'],
      },
      {
        name: 'sidebar-09',
        title: 'Sidebar 09',
        description: '邮件收件箱侧栏（All Inboxes / Inbox），可折叠为图标，带账户切换。',
        fileCount: 3,
        components: ['sidebar', 'switch', 'avatar', 'dropdown-menu', 'label'],
      },
      {
        name: 'sidebar-10',
        title: 'Sidebar 10',
        description: '工作区切换 + 收藏 / 工作区 / 主次导航 + 操作按钮与 Popover。',
        fileCount: 8,
        components: ['sidebar', 'popover', 'collapsible', 'button', 'dropdown-menu'],
      },
      {
        name: 'sidebar-11',
        title: 'Sidebar 11',
        description: '文件树（Tree）侧栏：Collapsible 嵌套目录结构。',
        fileCount: 3,
        components: ['sidebar', 'collapsible', 'breadcrumb', 'separator'],
      },
      {
        name: 'sidebar-12',
        title: 'Sidebar 12',
        description: '日历 + 日期选择器侧栏：可折叠日历分组与完整月历。',
        fileCount: 5,
        components: ['sidebar', 'calendar', 'collapsible', 'avatar', 'dropdown-menu'],
      },
      {
        name: 'sidebar-13',
        title: 'Sidebar 13',
        description: '设置对话框（SettingsDialog）侧栏：弹窗内嵌侧栏与设置内容区。',
        fileCount: 2,
        components: ['dialog', 'sidebar', 'breadcrumb', 'button'],
      },
      {
        name: 'sidebar-14',
        title: 'Sidebar 14',
        description: '右侧目录侧栏（side="right"），适合文档页右侧大纲。',
        fileCount: 2,
        components: ['sidebar', 'breadcrumb'],
      },
      {
        name: 'sidebar-15',
        title: 'Sidebar 15',
        description: '左右双栏工作区侧栏（SidebarLeft + SidebarRight），含日历与用户菜单。',
        fileCount: 12,
        components: ['sidebar', 'calendar', 'collapsible', 'avatar', 'dropdown-menu'],
      },
      {
        name: 'sidebar-16',
        title: 'Sidebar 16',
        description: '带站点顶栏（SiteHeader）+ 企业切换 + 项目列表 + 搜索的侧栏。',
        fileCount: 8,
        components: ['sidebar', 'collapsible', 'avatar', 'dropdown-menu', 'breadcrumb'],
      },
      {
        name: 'sidebar-demo',
        title: 'Sidebar Demo',
        description: '最基础的 Sidebar 演示页：Application 分组与 5 个图标菜单项。',
        fileCount: 1,
        components: ['sidebar'],
      },
    ],
  ),
]

export const blocks: BlockMeta[] = blockGroups.flatMap(group => group.blocks)

export const BLOCK_TOTAL = blocks.length
export const GROUP_TOTAL = blockGroups.length
export const TOTAL_FILES = blocks.reduce((sum, block) => sum + block.fileCount, 0)
export const UI_COMPONENT_COUNT = 27

const blockIndex = new Map(blocks.map(block => [block.name, block]))

export function getBlock(name: string): BlockMeta | undefined {
  return blockIndex.get(name)
}
