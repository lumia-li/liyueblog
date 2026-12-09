---
title: "Complementary Shaders MC 26.4 中文翻译"
published: 2026-12-09
description: "shader ver.r5.10.1"
image: ""
tags:
  - "mc"
category: ""
draft: false
---

```lang
#shaders/lang/en_us.lang

#Profiles
profile.POTATO=§a极低
profile.VERYLOW=§a非常低
profile.LOW=§a低
profile.MEDIUM=§a中
profile.HIGH=§e高（默认）
profile.VERYHIGH=§e非常高
profile.ULTRA=§c极致
profile.COMPLEMENTARY=§4§lComplementary
profile.comment=光影预设会更改性能设置，在视觉保真度和性能之间取得最优平衡。§e[*]§r 除非你清楚自己在做什么，否则建议从这些预设中选择一个。§e[*]§r 所有受影响的设置都可以在“性能设置”菜单中找到。

#Information
screen.INFORMATION=信息
screen.INFORMATION.comment=本节中的按钮仅用于提供信息。

option.info0=§b将鼠标悬停在按钮上
value.info0.0=
option.info0.comment=本节中的按钮仅用于提供信息。

option.info1=如何获得更高性能
value.info1.0=
option.info1.comment=- 性能在 Minecraft 中是个复杂话题，受很多因素影响，但你可以试试这些方法：- 使用 Iris+Sodium 而不是 Optifine，因为 Optifine 存在一些问题，有时甚至会导致你无法读完这段说明。- 降低“预设”光影设置，这些预设经过仔细测试，在视觉和性能之间取得了最佳比例。- 降低渲染距离，建议设置为比所选预设的“阴影距离”高 2-4 个区块，例如“高”预设用 16 个区块渲染距离，土豆预设用 6 个区块。- 确保分辨率不要过高，1920x1080 适合中端系统，1440p 适合高端系统，4k 则过高。- 确保没有安装过多模组，即使大多数是“优化模组”，它们对光影的帮助通常也不大。另外，某些资源包，尤其是增加复杂植被/树叶的资源包，会消耗大量性能。

option.info2=最佳设置是什么
value.info2.0=
option.info2.comment=- 最佳设置是主观的，但对大多数人来说，使用默认“预设”选项就接近最佳。- 默认设置经过多年社区评估、测试和反馈打磨，同时非常注重视觉与性能的比例。- 但你仍然可以随意调整，享受折腾的乐趣！

option.info3=预设或视觉风格是什么
value.info3.0=
option.info3.comment=- “预设”会更改“性能设置”菜单中的设置，但不会影响任何偏好类设置。- “视觉风格”会更改许多偏好类设置中的“按风格设置”值，但不会对性能产生重要影响。- Complementary Reimagined 和 Unbound 的唯一区别是“视觉风格”的默认选项。

option.info4=什么是 RP 支持
value.info4.0=
option.info4.comment=- RP 支持选项决定光影包如何处理 Minecraft 的不同方块。- 例如，§bIntegratedPBR+§r 会把金块视为反光物体，而 §elabPBR§r 或 §eseuspbr§r 需要你安装资源包来告诉光影这一点。- 将 RP 支持设为 §a基础§r 后，除了水等少数例外，不会有方块被特殊处理。

option.info5=黄色设置是什么
value.info5.0=
option.info5.comment=- 名称显示为黄色的设置表示它虽然不在“性能设置”分类中，但仍会对性能产生可测量的影响。- 如果启用后选项文字变红，说明性能开销非常高。

option.info6=有推荐的模组吗
value.info6.0=
option.info6.comment=- 除了必不可少的 Iris 和 Sodium，我推荐使用方块实体优化模组，如“Optimized Block Entities”或“Enhanced Block Entities”来提升性能。- 除此之外，“RenderScale”模组适合轻松调整分辨率。- 还值得一提的是“Voxy”或“Distant Horizons”模组，它们能以非极端的性能开销获得极远的渲染距离；如果使用其中任一模组，建议 Voxy 渲染距离设为 64 到 256 个区块，或 Distant Horizons 距离设为 64 到 128 个区块，同时常规渲染距离设为 8 到 12 个区块。- 最后，你可以安装“Euphoria Patches”模组，它会在光影列表中添加一个功能更多的修改版 Complementary；即使你不使用修改版 Complementary-Euphoria 光影包，它也会添加一些 Iris 修复/调整，例如让彩色照明在极高世界坐标处也能工作。

option.info7=在哪里提问或报告问题
value.info7.0=
option.info7.comment=- 请使用 Complementary Discord 服务器提问，或使用 Github 页面的“issues”部分。- www.complementary.dev/discord。- www.complementary.dev/github

option.info8=如何加入社区
value.info8.0=
option.info8.comment=- 你可以加入 Complementary Discord 服务器，加入我们友好的社区，并联系开发者或经验丰富的社区成员。- www.complementary.dev/discord

option.info9=如何支持 Complementary
value.info9.0=
option.info9.comment=- 支持 Complementary 的最佳方式是分享给朋友或社交媒体，但你也可以直接在 Patreon 上支持主要开发者（我！）。- www.patreon.com/emingt

option.info10=致谢
value.info10.0=
option.info10.comment=- EminGT：Complementary 的主要开发者。- Capt Tatsu：BSL Shaders 的开发者，他的慷慨是 Complementary 得以实现的最初原因。- 特别感谢：IMS212、sp614x、Chocapic13、Robobo1221、SixthSurge、null511、fayer3、catlikecoding、Builderb0y、Jessie、SpacEagle17、isuewo、flytrap、gri573、FoZy-STYLE、plazmal、aceralex

#Style
option.SHADER_STYLE=视觉风格
option.SHADER_STYLE.comment=决定光影包的默认视觉风格。§bReimagined§r：在保留 Minecraft 独特视觉元素的同时对其进行补充。§dUnbound§r：以半写实奇幻风格重新设计 Minecraft 的视觉效果。§e[*]§r 受影响的设置：水风格、云风格、太阳/月亮风格、太阳/月亮角度、极光风格、发光矿石。
value.SHADER_STYLE.1=§bReimagined
value.SHADER_STYLE.4=§dUnbound

#Screens
screen.PERFORMANCE_SETTINGS=§e性能设置§r
screen.PERFORMANCE_SETTINGS.comment=与性能直接相关、会被不同光影预设更改的设置。

screen.ATMOSPHERE_SETTINGS=大气
screen.ATMOSPHERE_SETTINGS.comment=与大气相关的设置。

screen.ATM_COLOR_SETTINGS=大气颜色倍增器
screen.ATM_COLOR_SETTINGS.comment=允许自定义主要出现在天空和雾中的大气颜色。

screen.MORNING_ATM_MULTS=日出/日落时间
screen.NOON_ATM_MULTS=正午时间
screen.NIGHT_ATM_MULTS=夜间时间
screen.RAIN_ATM_MULTS=雨天天气
screen.NETHER_ATM_MULTS=下界维度
screen.END_ATM_MULTS=末地维度

screen.CLOUD_SETTINGS=云
screen.CLOUD_SETTINGS.comment=与云相关的设置。

screen.CLOUD_COLOR_SETTINGS=云颜色
screen.CLOUD_COLOR_SETTINGS.comment=更改云颜色的设置。

screen.CLOUD_UNBOUND_SETTINGS=Unbound 云设置
screen.CLOUD_REIMAGINED_SETTINGS=Reimagined 云设置

screen.FOG_SETTINGS=雾
screen.FOG_SETTINGS.comment=与各种类型雾相关的设置。

screen.SUN_MOON_SETTINGS=太阳/月亮
screen.SUN_MOON_SETTINGS.comment=与太阳和月亮相关的设置。

screen.NETHER_SETTINGS=下界维度
screen.NETHER_SETTINGS.comment=与下界维度相关的设置。

screen.END_SETTINGS=末地维度
screen.END_SETTINGS.comment=与末地维度相关的设置。

screen.WEATHER_SETTINGS=雨/天气
screen.WEATHER_SETTINGS.comment=与天气状况相关的设置

screen.CAMERA_SETTINGS=相机
screen.CAMERA_SETTINGS.comment=与视图/相机相关的设置。

screen.TONEMAP_SETTINGS=色彩平衡
screen.TONEMAP_SETTINGS.comment=决定画面色彩平衡的设置。

screen.COLORGRADING_SETTINGS=色彩分级
screen.COLORGRADING_SETTINGS.comment=用于混合最终颜色通道的设置。

screen.WORLD_BLUR_SETTINGS=世界模糊
screen.WORLD_BLUR_SETTINGS.comment=与精致世界模糊效果相关的设置。

screen.TAA_SETTINGS=时间滤波设置
screen.TAA_SETTINGS.comment=决定时间抗锯齿行为的设置。

screen.MATERIAL_SETTINGS=材质
screen.MATERIAL_SETTINGS.comment=与 Minecraft 材质相关的设置。

screen.IPBR_SETTINGS=IntegratedPBR+ 材质
screen.IPBR_SETTINGS.comment=与 IntegratedPBR+ 功能相关的设置。

screen.GLOWING_ORE_SETTINGS=发光矿石
screen.GLOWING_ORE_SETTINGS.comment=调整矿石方块发光的设置。

screen.GLOWING_STUFF_SETTINGS=发光物品
screen.GLOWING_STUFF_SETTINGS.comment=调整杂项方块发光的设置。

screen.OTHER_IPBR_SETTINGS=其他 IPBR+ 功能
screen.OTHER_IPBR_SETTINGS.comment=杂项 IntegratedPBR+ 设置。

screen.CUSTOM_PBR_SETTINGS=labPBR/seuspbr 材质
screen.CUSTOM_PBR_SETTINGS.comment=与 labPBR/seuspbr 功能相关的设置。

screen.LIGHTING_SETTINGS=照明
screen.LIGHTING_SETTINGS.comment=与照明相关的设置。

screen.LIGHT_COLOR_SETTINGS=照明颜色倍增器
screen.LIGHT_COLOR_SETTINGS.comment=允许自定义所有表面上看到的照明颜色。

screen.MORNING_LIGHT_MULTS=日出/日落时间
screen.NOON_LIGHT_MULTS=正午时间
screen.NIGHT_LIGHT_MULTS=夜间时间
screen.RAIN_LIGHT_MULTS=雨天天气
screen.NETHER_LIGHT_MULTS=下界维度
screen.END_LIGHT_MULTS=末地维度

screen.BLOCKLIGHT_SETTINGS=方块光 §e[*]§r
screen.BLOCKLIGHT_SETTINGS.comment=调整光源方块发出照明的设置。§e[*]§r 如果启用了高级颜色追踪，红/绿/蓝颜色设置将不会影响大多数光源。

screen.MOON_PHASE_INF_SETTINGS=月相影响
screen.MOON_PHASE_INF_SETTINGS.comment=决定不同月相如何影响夜间照明的设置。

screen.ACT_FEATURES_SETTINGS=ACT 独家功能 §e[*]§r
screen.ACT_FEATURES_SETTINGS.comment=关于高级颜色追踪独家功能的设置。§e[*]§r 这些功能仅在性能设置中启用高级颜色追踪且系统支持时有效。

screen.PIXELATED_LIGHTING_SETTINGS=像素化照明
screen.PIXELATED_LIGHTING_SETTINGS.comment=使某些照明效果像素化的设置。

screen.WATER_SETTINGS=水
screen.WATER_SETTINGS.comment=关于水的设置。

screen.WATER_COLOR_SETTINGS=水面颜色

screen.UNDERWATER_COLOR_SETTINGS=水下颜色

screen.WATER_WAVE_SETTINGS=波动水面法线 §e[*]§r
screen.WATER_WAVE_SETTINGS.comment=自定义水面上表面方向波（法线）的设置。§e[*]§r 这些设置仅在“水风格”设为“Reimagined + Waves”或“Unbound”时有效。

screen.WAVING_SETTINGS=波动纹理
screen.WAVING_SETTINGS.comment=关于波动纹理的设置。

screen.OTHER_SETTINGS=其他
screen.OTHER_SETTINGS.comment=不属于任何其他分类的设置。

screen.SELECT_OUTLINE_SETTINGS=选择轮廓
screen.SELECT_OUTLINE_SETTINGS.comment=更改方块选择轮廓的设置。

screen.WORLD_OUTLINE_SETTINGS=世界轮廓
screen.WORLD_OUTLINE_SETTINGS.comment=关于可选轮廓效果的设置。

#Settings
option.RP_MODE=RP 支持
option.RP_MODE.comment=更改许多内部计算，以决定不同方块和材质如何渲染。§bIntegrated PBR+§r：计算 PBR 和额外效果，对大多数场景高度推荐。§a基础§r：无 PBR 或额外效果。§elabPBR/seuspbr§r：使用所需 PBR 资源包的材质。
value.RP_MODE.0=§a基础
value.RP_MODE.1=§bIntegrated PBR+
value.RP_MODE.2=§eseuspbr（需要 RP）
value.RP_MODE.3=§elabPBR（需要 RP）

option.WATER_REFLECT_QUALITY=水面反射质量
option.WATER_REFLECT_QUALITY.comment=调整半透明物体上反射的视觉质量。§c中§r：水和半透明物体上的屏幕空间光线追踪反射。§e土豆§r：用更快的方法替换水和半透明反射，某些情况下可能看起来不正确。§a关闭§r：无反射。
value.WATER_REFLECT_QUALITY.-1=§a关闭
value.WATER_REFLECT_QUALITY.0=§a仅天空
value.WATER_REFLECT_QUALITY.1=§e土豆
value.WATER_REFLECT_QUALITY.2=§c中

option.BLOCK_REFLECT_QUALITY=方块反射质量 §e[*]§r
option.BLOCK_REFLECT_QUALITY.comment=调整固体材质上反射的视觉质量。§c高§r：太阳/月亮高光 + 高级镜面反射。§e低§r：仅太阳/月亮高光。§e[*]§r RP 支持选项必须设为非基础，才会出现任何镜面反射。
value.BLOCK_REFLECT_QUALITY.0=§a关闭
value.BLOCK_REFLECT_QUALITY.1=§e低
value.BLOCK_REFLECT_QUALITY.3=§c高

option.SHADOW_QUALITY=实时阴影
option.SHADOW_QUALITY.comment=调整阴影质量。每一级都会进一步减少阴影噪点伪影，§e低§r和§e非常低§r使用更简单的阴影过滤，§e非常低§r还会禁用彩色阴影，§a关闭§r完全禁用阴影和光柱。§e[*]§r 如果你禁用时间滤波或启用像素化阴影设置，此设置在内部会被限制为“低”。
value.SHADOW_QUALITY.-1=§a关闭
value.SHADOW_QUALITY.0=§e非常低
value.SHADOW_QUALITY.1=§e低
value.SHADOW_QUALITY.2=§e中
value.SHADOW_QUALITY.3=§c高
value.SHADOW_QUALITY.4=§c非常高
value.SHADOW_QUALITY.5=§4§l极致

option.LIGHTSHAFT_QUALI_DEFINE=光柱质量 §e[*]§r
option.LIGHTSHAFT_QUALI_DEFINE.comment=调整光柱质量。每一级都会进一步减少噪点伪影。§e[*]§r “实时阴影”必须设为非关闭，光柱才能工作。§e[*]§r 此设置还控制末地光束质量，但“关闭”选项会被当作“低”。
value.LIGHTSHAFT_QUALI_DEFINE.0=§a关闭
value.LIGHTSHAFT_QUALI_DEFINE.1=§e低
value.LIGHTSHAFT_QUALI_DEFINE.2=§e中
value.LIGHTSHAFT_QUALI_DEFINE.3=§c高
value.LIGHTSHAFT_QUALI_DEFINE.4=§4§l非常高

option.shadowDistance=阴影距离
option.shadowDistance.comment=调整从玩家处渲染实时阴影的距离。§c[-]§r 较低的值可能导致过度光柱泄漏。
value.shadowDistance.64.0=§a4 区块 §c[-]
value.shadowDistance.80.0=§a5 区块 §c[-]
value.shadowDistance.96.0=§a6 区块 §c[-]
value.shadowDistance.112.0=§a7 区块 §c[-]
value.shadowDistance.128.0=§a8 区块
value.shadowDistance.160.0=§e10 区块
value.shadowDistance.192.0=§e12 区块
value.shadowDistance.224.0=§e14 区块
value.shadowDistance.256.0=§c16 区块
value.shadowDistance.320.0=§c20 区块
value.shadowDistance.384.0=§4§l24 区块
value.shadowDistance.512.0=§4§l32 区块
value.shadowDistance.768.0=§4§l§n§o48 区块
value.shadowDistance.1024.0=§4§k-§r§4§l§n§o64 区块§r§4§k-

option.ENTITY_SHADOW=实体阴影
option.ENTITY_SHADOW.comment=启用实体和方块实体投射的阴影。“常规实体”包括动物和怪物等，而“完整”选项还包括箱子等方块实体。§c[-]§r 实体阴影对性能的影响远超预期，某些情况下会消耗超过 50% 的帧率。
value.ENTITY_SHADOW.-1=§a关闭
value.ENTITY_SHADOW.1=§c常规实体
value.ENTITY_SHADOW.2=§4§k-§r§4§l§n§o完整§r§4§k- §r§c[-]

option.DETAIL_QUALITY=细节质量
option.DETAIL_QUALITY.comment=调整几个影响性能的小项目，包括：水材质、TAA、照明调整、夜空星云、下界风暴、天空效果反射、雨坑准确性、波动效果、运动模糊、反射修复、半透明物体纹理过滤的质量。
value.DETAIL_QUALITY.0=§a土豆
value.DETAIL_QUALITY.2=§e中
value.DETAIL_QUALITY.3=§c高
value.DETAIL_QUALITY.4=§4§k-§r§4§l§n§o极致§r§4§k-

option.CLOUD_QUALITY=云质量
option.CLOUD_QUALITY.comment=调整 Reimagined/Unbound 云风格的照明、细节和采样质量。§e[*]§r 此设置仅适用于“Reimagined”或“Unbound”云风格。
value.CLOUD_QUALITY.0=§a关闭
value.CLOUD_QUALITY.1=§a低
value.CLOUD_QUALITY.2=§e中
value.CLOUD_QUALITY.3=§c高

option.FXAA_DEFINE=抗锯齿（FXAA）
option.FXAA_DEFINE.comment=启用快速近似抗锯齿（FXAA），基本就是一种让画面更平滑的效果。
value.FXAA_DEFINE.-1=§a关闭
value.FXAA_DEFINE.1=§e开启

option.SSAO_QUALI_DEFINE=边缘阴影（SSAO）质量
option.SSAO_QUALI_DEFINE.comment=调整屏幕空间环境光遮蔽（SSAO）的质量，它为场景边缘添加额外环境阴影。每一级都会进一步减少 SSAO 噪点伪影。
value.SSAO_QUALI_DEFINE.0=§a关闭
value.SSAO_QUALI_DEFINE.2=§e中
value.SSAO_QUALI_DEFINE.3=§c高

option.ANISOTROPIC_FILTER=纹理过滤
option.ANISOTROPIC_FILTER.comment=使用各向异性过滤提升 mipmap 纹理质量。§e[*]§r 确保视频设置中的“Mipmap 级别”设为最大（4），否则效果不会好。
value.ANISOTROPIC_FILTER.0=§a关闭
value.ANISOTROPIC_FILTER.4=§e4x
value.ANISOTROPIC_FILTER.8=§e8x
value.ANISOTROPIC_FILTER.16=§4§l16x

option.COLORED_LIGHTING=高级颜色追踪 §e[*]§r
option.COLORED_LIGHTING.comment=使用体素化和洪水填充照明为方块光添加颜色，并引入一些新光源。§e[*]§r 此功能仅在 Iris 和支持的平台上有效。§e[*]§r 如果“实时阴影”为关闭，此设置将被禁用。§a[+]§r 高级颜色追踪系统还会启用一些其他功能，你可以在“其他”->“ACT 功能”菜单中单独启用/禁用。§c[-]§r 此效果使用较高区块值时对性能的影响远超预期，每提升一级可能消耗前一级两倍以上的性能。§c[-]§r 在处理非完整方块或模组方块时，彩色照明可能产生一些光色泄漏问题。
value.COLORED_LIGHTING.0=§a关闭
value.COLORED_LIGHTING.128=§c4 区块
value.COLORED_LIGHTING.192=§c6 区块
value.COLORED_LIGHTING.256=§4§l8 区块
value.COLORED_LIGHTING.384=§4§l12 区块
value.COLORED_LIGHTING.512=§4§l§n§o16 区块
value.COLORED_LIGHTING.768=§4§l§n§o24 区块 §r§c[-]
value.COLORED_LIGHTING.1024=§4§k-§r§4§l§n§o32 区块§r§4§k- §r§c[-]

option.WORLD_SPACE_REFLECTIONS=世界空间反射 §e[*]§r
option.WORLD_SPACE_REFLECTIONS.comment=在世界空间中计算反射，而非屏幕空间。§e[*]§r 此功能仅在性能设置中启用高级颜色追踪且系统支持时有效。§e[*]§r 此效果的最大距离取决于高级颜色追踪距离，但出于技术原因内部上限为 16 个区块。§c[-]§r 此效果可能严重影响性能，尤其是高级颜色追踪距离较高时。§c[-]§r 世界空间反射可能与模组或资源包产生多种问题。
value.WORLD_SPACE_REFLECTIONS.-1=§a关闭
value.WORLD_SPACE_REFLECTIONS.1=§4§l§n§o开启

option.WORLD_SPACE_REF_MODE=WSR 模式 §e[*]§r
option.WORLD_SPACE_REF_MODE.comment=决定世界空间反射的运行模式。§e[*]§r “仅 WSR”模式适合消除所有屏幕空间反射伪影，因为它只显示世界空间反射；但“WSR + SSR”模式更适合在反射中获得更多总细节，因为屏幕空间反射可以访问屏幕上所有细节，而不受方块或设定距离限制。
value.WORLD_SPACE_REF_MODE.1=仅 WSR
value.WORLD_SPACE_REF_MODE.2=WSR + SSR

option.WORLD_SPACE_PLAYER_REF=WS 玩家反射
option.WORLD_SPACE_PLAYER_REF.comment=使当前玩家自己的玩家模型在世界空间反射中被反射。
value.WORLD_SPACE_PLAYER_REF.-1=关闭
value.WORLD_SPACE_PLAYER_REF.1=开启

option.SSAO_I=边缘阴影强度（SSAO）
option.SSAO_I.comment=决定屏幕空间环境光遮蔽（SSAO）的强度，它为场景边缘添加额外环境阴影。§e[*]§r 如果“性能设置”中禁用了 SSAO，此设置无效。
value.SSAO_I.0=关闭

option.VANILLAAO_I=边缘阴影强度（原版）
option.VANILLAAO_I.comment=决定 Minecraft 环境光遮蔽的强度，它为场景边缘添加额外环境阴影。
value.VANILLAAO_I.0=关闭

option.BORDER_FOG=边界雾
option.BORDER_FOG.comment=在已加载世界边缘添加浓雾以隐藏区块边界。§e[*]§r 渲染距离低于 8 个区块时，建议禁用边界雾。

option.ATM_FOG_MULT=大气雾
option.ATM_FOG_MULT.comment=调整基于高度的雾的强度。
value.ATM_FOG_MULT.0.50=非常微妙
value.ATM_FOG_MULT.0.65=微妙
value.ATM_FOG_MULT.0.80=正常
value.ATM_FOG_MULT.0.95=强烈

option.ATM_FOG_DISTANCE=大气雾距离
option.ATM_FOG_DISTANCE.comment=调整大气雾开始出现的相机距离。§e[*]§r 注意，雾距离也会根据视频设置中的渲染距离自动调整。

option.ATM_FOG_ALTITUDE=大气雾高度
option.ATM_FOG_ALTITUDE.comment=决定大气雾最显著出现的高度。

option.CAVE_FOG=洞穴雾
option.CAVE_FOG.comment=在深层地下区域启用额外雾。

option.LIGHTSHAFT_BEHAVIOUR=光柱模式
option.LIGHTSHAFT_BEHAVIOUR.comment=决定光柱的行为。§a[+]§r 场景感知光柱会在常规和极端模式之间自动过渡以提供最佳效果。§c[-]§r 极端模式不推荐用于一般游戏，可能严重影响性能。
value.LIGHTSHAFT_BEHAVIOUR.0=关闭
value.LIGHTSHAFT_BEHAVIOUR.1=场景感知 §a[+]
value.LIGHTSHAFT_BEHAVIOUR.2=常规
value.LIGHTSHAFT_BEHAVIOUR.3=极端 §c[-]

option.LIGHTSHAFT_SMOKE=§e光柱烟雾§r
option.LIGHTSHAFT_SMOKE.comment=为光柱添加体积烟雾。§c[-]§r 此效果可能严重影响性能。

option.SPECIAL_PALE_GARDEN_LIGHTSHAFTS=特殊苍白花园光柱
option.SPECIAL_PALE_GARDEN_LIGHTSHAFTS.comment=使“苍白花园”生物群系中的光柱看起来更有氛围。

option.LIGHTSHAFT_NOON_I=光柱正午倍增器
option.LIGHTSHAFT_SUNSET_I=光柱日落倍增器
option.LIGHTSHAFT_NIGHT_I=光柱夜间倍增器
option.LIGHTSHAFT_RAIN_I=光柱雨天倍增器
option.LIGHTSHAFT_WATER_I=光柱水下倍增器

option.LIGHTSHAFT_SUNSET_SATURATION=光柱日落颜色
option.LIGHTSHAFT_SUNSET_SATURATION.comment=调整日出和日落时光柱颜色获得的额外色彩饱和度。较高的值会产生偏红的橙色，较低的值则偏向黄色。

option.CLOUD_STYLE_DEFINE=云风格
option.CLOUD_STYLE_DEFINE.comment=决定云风格。§e[*]§r “按风格设置”表示该设置会由光影选项主菜单中的“视觉风格”自动决定。§e[*]§r “原版”风格需要在视频设置中启用云。
value.CLOUD_STYLE_DEFINE.-1=按风格设置
value.CLOUD_STYLE_DEFINE.0=关闭
value.CLOUD_STYLE_DEFINE.1=Reimagined
value.CLOUD_STYLE_DEFINE.3=Unbound
value.CLOUD_STYLE_DEFINE.50=原版 §e[*]

option.CLOUD_SHADOWS=云阴影
option.CLOUD_SHADOWS.comment=启用云投射的阴影。§e[*]§r 此设置仅适用于“Reimagined”或“Unbound”云风格。§e[*]§r 如果云风格设为“Unbound”，由于 Unbound 云更复杂，云阴影将是随机生成的。

option.CLOUD_CLOSED_AREA_CHECK=阻止室内出现云
option.CLOUD_CLOSED_AREA_CHECK.comment=执行额外检查以移除封闭区域内的云。§e[*]§r 此设置仅适用于“Reimagined”或“Unbound”云风格。§e[*]§r 如果“实时阴影”为关闭，此设置将被禁用。

option.CLOUD_ALT1=云高度 §e[*]§r
option.CLOUD_ALT1.comment=决定云出现的世界高度。§e[*]§r 此设置可能根据你的维度设置和模组在内部被提高或降低。§e[*]§r 此设置仅适用于“Reimagined”或“Unbound”云风格。

option.CLOUD_SPEED_MULT=云速度
option.CLOUD_SPEED_MULT.comment=决定云移动的速度。“与世界时间同步”设置使用 Minecraft 世界时间推进云位置，使同一服务器中的玩家看到的云一致。§e[*]§r 此设置仅适用于“Reimagined”或“Unbound”云风格。
value.CLOUD_SPEED_MULT.100=与世界时间同步

option.CLOUD_R=云红色倍增器
option.CLOUD_G=云绿色倍增器
option.CLOUD_B=云蓝色倍增器

option.CLOUD_UNBOUND_AMOUNT=云数量
option.CLOUD_UNBOUND_AMOUNT.comment=调整 Unbound 云的数量。

option.CLOUD_UNBOUND_SIZE_MULT=云缩小程度 §c[-]§r
option.CLOUD_UNBOUND_SIZE_MULT.comment=调整 Unbound 云的大小。值越高，云越小。§c[-]§r 更改此设置会禁用 Complementary 的“同一服务器玩家之间同步云”功能。

option.CLOUD_UNBOUND_RAIN_ADD=雨云增加量
option.CLOUD_UNBOUND_RAIN_ADD.comment=调整下雨/下雪时应用的云数量增加量。
prefix.CLOUD_UNBOUND_RAIN_ADD=+

option.DOUBLE_REIM_CLOUDS=双层 Reimagined 云
option.DOUBLE_REIM_CLOUDS.comment=启用第二层 Reimagined 云。§e[*]§r 此设置仅适用于“Reimagined”云风格。

option.CLOUD_ALT2=第二层云高度
option.CLOUD_ALT2.comment=决定第二层云出现的世界高度。§e[*]§r 此设置仅在“Reimagined”云风格下启用“双层 Reimagined 云”时有效。

option.NETHER_STORM=§e下界风暴§r
option.NETHER_STORM.comment=为下界维度添加类似烟雾的体积效果。§c[-]§r 此效果可能影响性能。

option.NETHER_STORM_I=下界风暴不透明度
option.NETHER_STORM_I.comment=调整下界风暴的不透明度。

option.NETHER_STORM_LOWER_ALT=下界风暴较低高度
option.NETHER_STORM_LOWER_ALT.comment=决定下界风暴的较低起点。下界风暴不会出现在此高度以下，并且在此高度正上方看起来最亮。

option.NETHER_STORM_HEIGHT=下界风暴高度
option.NETHER_STORM_HEIGHT.comment=决定下界风暴形成的高度。降低此值会使下界风暴聚集在“下界风暴较低高度”附近。

option.NETHER_VIEW_LIMIT=§e下界视距限制§r
option.NETHER_VIEW_LIMIT.comment=决定雾在下界中允许可见的最大距离。§c[-]§r 启用“下界风暴”时提高此设置可能影响性能。
value.NETHER_VIEW_LIMIT.96.0=6 区块
value.NETHER_VIEW_LIMIT.112.0=7 区块
value.NETHER_VIEW_LIMIT.128.0=8 区块
value.NETHER_VIEW_LIMIT.160.0=10 区块
value.NETHER_VIEW_LIMIT.192.0=12 区块
value.NETHER_VIEW_LIMIT.224.0=14 区块
value.NETHER_VIEW_LIMIT.256.0=16 区块
value.NETHER_VIEW_LIMIT.320.0=20 区块
value.NETHER_VIEW_LIMIT.384.0=24 区块
value.NETHER_VIEW_LIMIT.512.0=32 区块 §c[-]
value.NETHER_VIEW_LIMIT.768.0=48 区块 §c[-]
value.NETHER_VIEW_LIMIT.1024.0=64 区块 §c[-]
value.NETHER_VIEW_LIMIT.99999.0=无限制 §c[-]

option.NETHER_COLOR_MODE=颜色模式
option.NETHER_COLOR_MODE.comment=决定下界环境颜色的处理方式。恒定：颜色不会在生物群系之间变化。基于生物群系：颜色会随生物群系变化。基于生物群系（修改）：基于生物群系，但颜色经过重新平衡，以更好地契合 Complementary 的默认视觉方向。
value.NETHER_COLOR_MODE.3=基于生物群系（修改）
value.NETHER_COLOR_MODE.2=基于生物群系
value.NETHER_COLOR_MODE.0=恒定

option.END_BEAM_INTENSITY=末地光束强度
option.END_BEAM_INTENSITY.comment=调整末地维度中光束的亮度。

option.END_STAR_INTENSITY=末地星星强度
option.END_STAR_INTENSITY.comment=调整末地维度中星星的亮度。

option.END_FLASHES=末地闪光
option.END_FLASHES.comment=启用对 Minecraft 1.21.9 新增“末地闪光”环境功能的支持。天空中闪光的强度直接与末地光束强度相关联。

option.END_BEAM_CENTER_ALT=末地光束中心高度
option.END_BEAM_CENTER_ALT.comment=调整末地光束在世界 y 轴上居中的高度。

option.END_BEAM_HEIGHT=末地光束高度
option.END_BEAM_HEIGHT.comment=调整末地光束的物理高度。

option.TM_EXPOSURE=整体亮度
option.TM_EXPOSURE.comment=也称为“色调映射曝光”。调整整个画面的整体亮度。

option.TM_CONTRAST=整体对比度
option.TM_CONTRAST.comment=调整暗色的暗度和亮色的亮度。

option.T_SATURATION=饱和度
option.T_SATURATION.comment=调整画面的整体色彩鲜艳度。

option.T_VIBRANCE=较淡颜色饱和度
option.T_VIBRANCE.comment=也称为“自然饱和度”。调整画面的色彩鲜艳度，但已经鲜艳的像素受影响较小。

option.TM_DARK_DESATURATION=暗部去饱和
option.TM_DARK_DESATURATION.comment=调整应用于较暗区域的色彩变淡效果量。

option.TM_WHITE_PATH=白色可达性
option.TM_WHITE_PATH.comment=调整较亮颜色达到白色的容易程度。

option.COLORGRADING=§e色彩分级
option.COLORGRADING.comment=启用可自由混合最终颜色通道的设置。
option.GR_RR=红到红
option.GR_RG=红到绿
option.GR_RB=红到蓝
option.GR_RC=红色曲线
option.GR_GR=绿到红
option.GR_GG=绿到绿
option.GR_GB=绿到蓝
option.GR_GC=绿色曲线
option.GR_BR=蓝到红
option.GR_BG=蓝到绿
option.GR_BB=蓝到蓝
option.GR_BC=蓝色曲线

option.WATER_STYLE_DEFINE=水风格
option.WATER_STYLE_DEFINE.comment=决定水的风格。§e[*]§r “按风格设置”表示该设置会由光影选项主菜单中的“视觉风格”自动决定。
value.WATER_STYLE_DEFINE.-1=按风格设置
value.WATER_STYLE_DEFINE.1=Reimagined
value.WATER_STYLE_DEFINE.2=Reimagined + Waves
value.WATER_STYLE_DEFINE.3=Unbound

option.WATER_CAUSTIC_STYLE_DEFINE=水焦散风格
option.WATER_CAUSTIC_STYLE_DEFINE.comment=决定水阴影（也称为水焦散）的风格。
value.WATER_CAUSTIC_STYLE_DEFINE.-1=与水相同
value.WATER_CAUSTIC_STYLE_DEFINE.1=Reimagined
value.WATER_CAUSTIC_STYLE_DEFINE.3=Unbound

option.WATER_REFRACTION_DEFINE=水折射
option.WATER_REFRACTION_DEFINE.comment=为水和下界传送门添加水折射效果。
value.WATER_REFRACTION_DEFINE.-1=§a由 DQ 决定
value.WATER_REFRACTION_DEFINE.0=§a关闭
value.WATER_REFRACTION_DEFINE.1=§c开启

option.WATER_REFRACTION_INTENSITY=水折射强度 §e[*]§r
option.WATER_REFRACTION_INTENSITY.comment=调整水折射和水下扭曲的强度。§e[*]§r 此设置仅在细节质量为“高”时完全有效，否则只会影响微妙的水下扭曲。

option.WATER_FOAM_I=水泡沫强度
option.WATER_FOAM_I.comment=决定水边缘泡沫的不透明度。§e[*]§r 此设置仅在细节质量为中或更高时有效。

option.WATER_ALPHA_MULT=水不透明度系数
option.WATER_ALPHA_MULT.comment=调整水的浑浊程度。§c[-]§r 极端值会破坏水照明平衡。§e[*]§r 此设置仅在细节质量为中或更高时有效。

option.WATER_FOG_MULT=水雾系数
option.WATER_FOG_MULT.comment=调整水雾看起来有多近。值越高，雾越近。§c[-]§r 极端值会破坏水照明平衡。

option.WATERCOLOR_R=水面红色倍增器
option.WATERCOLOR_G=水面绿色倍增器
option.WATERCOLOR_B=水面蓝色倍增器

option.WATERCOLOR_MODE=颜色模式
option.WATERCOLOR_MODE.comment=决定水颜色的处理方式。恒定：水颜色不会在生物群系之间变化。基于生物群系：颜色会随生物群系变化。基于生物群系（限制）：基于生物群系，但防止水面颜色在某些生物群系中变得怪异。§e[*]§r 此设置在低于 1.13 的 Minecraft 版本中无法正常工作。
value.WATERCOLOR_MODE.3=基于生物群系（限制）
value.WATERCOLOR_MODE.2=基于生物群系
value.WATERCOLOR_MODE.0=恒定

option.BRIGHT_CAVE_WATER=更亮的浅水/洞穴水
option.BRIGHT_CAVE_WATER.comment=使浅水或封闭区域的水更亮，以提高洞穴中的可见度，并为海洋浅水区增加一些色彩细节。§e[*]§r 出于技术原因，如果水不透明度系数设为高于 199，此效果将无效。

option.UNDERWATERCOLOR_R=水下红色倍增器
option.UNDERWATERCOLOR_G=水下绿色倍增器
option.UNDERWATERCOLOR_B=水下蓝色倍增器

option.WATER_BUMPINESS=波浪强度
option.WATER_BUMPINESS.comment=调整水面上表面方向波（法线）的强度。

option.WATER_BUMP_SMALL=波浪强度 - 小波浪
option.WATER_BUMP_SMALL.comment=调整比其他波浪更小的波浪强度。

option.WATER_BUMP_MED=波浪强度 - 中波浪
option.WATER_BUMP_MED.comment=调整与其他波浪相比中等大小的波浪强度。

option.WATER_BUMP_BIG=波浪强度 - 大波浪
option.WATER_BUMP_BIG.comment=调整比其他波浪更大的波浪强度。

option.WATER_SPEED_MULT=波浪速度
option.WATER_SPEED_MULT.comment=调整水面上表面方向波（法线）的移动速度。

option.WATER_SIZE_MULT=波浪大小
option.WATER_SIZE_MULT.comment=调整水面上表面方向波（法线）看起来有多大。

option.SUN_ANGLE=太阳/月亮角度
option.SUN_ANGLE.comment=调整正午时太阳/月亮相对于世界的角度。§a[+]§r Reimagined 的照明模型经过专门设计，使“0”太阳角度与其他角度一样有效。
value.SUN_ANGLE.-1=按风格设置
value.SUN_ANGLE.0=0 §r(§bReimagined§r)
value.SUN_ANGLE.-40=-40 §r(§dUnbound§r)

option.SUN_MOON_STYLE_DEFINE=太阳/月亮风格
option.SUN_MOON_STYLE_DEFINE.comment=决定太阳/月亮的风格。§e[*]§r 由于太阳/月亮/天空盒区分的限制，此设置可能与某些资源包产生不正确交互。
value.SUN_MOON_STYLE_DEFINE.-1=按风格设置
value.SUN_MOON_STYLE_DEFINE.1=Reimagined
value.SUN_MOON_STYLE_DEFINE.2=Unbound
value.SUN_MOON_STYLE_DEFINE.3=Unbound - 更小

option.SUN_MOON_HORIZON=太阳/月亮地平线
option.SUN_MOON_HORIZON.comment=防止太阳/月亮出现在地平线以下。

option.SUN_MOON_DURING_RAIN=雨天时的太阳/月亮 §e[*]§r
option.SUN_MOON_DURING_RAIN.comment=决定下雨时太阳和月亮是否可见。§e[*]§r 此设置还会改变下雨时的照明平衡。

option.IMPROVED_RAIN_DEFINE=改进的天气纹理
option.IMPROVED_RAIN_DEFINE.comment=启用改进的天气纹理处理，允许更好的颜色，并修复 Minecraft 中雨/雪在彩色或修改过的玻璃后不可见的 bug。
value.IMPROVED_RAIN_DEFINE.0=关闭
value.IMPROVED_RAIN_DEFINE.1=开启

option.NIGHT_STAR_AMOUNT=夜空星星数量
option.NIGHT_STAR_AMOUNT.comment=决定夜空中的星星数量。
value.NIGHT_STAR_AMOUNT.0=关闭
value.NIGHT_STAR_AMOUNT.1=低
value.NIGHT_STAR_AMOUNT.2=中
value.NIGHT_STAR_AMOUNT.3=高
value.NIGHT_STAR_AMOUNT.4=非常高

option.RAINBOWS=彩虹
option.RAINBOWS.comment=启用早晨/傍晚出现在太阳对面的彩虹。
value.RAINBOWS.0=关闭
value.RAINBOWS.1=雨后
value.RAINBOWS.3=始终

option.RAINBOW_STYLE_DEFINE=彩虹风格
option.RAINBOW_STYLE_DEFINE.comment=决定彩虹风格。§e[*]§r “按风格设置”表示该设置会由光影选项主菜单中的“视觉风格”自动决定。
value.RAINBOW_STYLE_DEFINE.-1=按风格设置
value.RAINBOW_STYLE_DEFINE.1=Reimagined
value.RAINBOW_STYLE_DEFINE.4=Unbound

option.AURORA_STYLE_DEFINE=北极光风格
option.AURORA_STYLE_DEFINE.comment=决定夜空中出现的北极光的风格。
value.AURORA_STYLE_DEFINE.-1=按风格设置
value.AURORA_STYLE_DEFINE.0=关闭
value.AURORA_STYLE_DEFINE.1=Reimagined
value.AURORA_STYLE_DEFINE.2=Unbound

option.AURORA_CONDITION=极光条件
option.AURORA_CONDITION.comment=极光条件设置决定北极光出现的条件。§e[*]§r 无论此设置如何，北极光都只会在夜间出现。
value.AURORA_CONDITION.0=每晚
value.AURORA_CONDITION.1=满月
value.AURORA_CONDITION.2=雪地生物群系
value.AURORA_CONDITION.3=雪地生物群系中的满月
value.AURORA_CONDITION.4=满月或雪地生物群系

option.NIGHT_NEBULAE=§e夜空星云§r
option.NIGHT_NEBULAE.comment=为夜空添加星系风格的星云。星云是程序化生成的，每晚看起来都不同。§c[-]§r 此效果可能影响性能。§e[*]§r “Nebulae”不是拼写错误，它是 Nebula（星云）的复数形式 =D
value.NIGHT_NEBULAE.-1=关闭
value.NIGHT_NEBULAE.1=§e开启

option.NIGHT_NEBULA_I=夜空星云亮度
option.NIGHT_NEBULA_I.comment=调整夜空星云的亮度。

option.RAIN_STYLE=雨天天气风格
option.RAIN_STYLE.comment=决定雨天天气的风格。
value.RAIN_STYLE.1=轻柔 & 温暖
value.RAIN_STYLE.2=厚重 & 寒冷

option.SPECIAL_BIOME_WEATHER=特殊寒冷/干燥天气
option.SPECIAL_BIOME_WEATHER.comment=改变寒冷和干燥生物群系中的大气平衡，使其感觉像暴风雪或沙尘暴。

option.WEATHER_TEX_OPACITY=天气纹理不透明度
option.WEATHER_TEX_OPACITY.comment=调整降雨/降雪天气纹理的不透明度。

option.SHADOW_SMOOTHING=§e阴影平滑§r
option.SHADOW_SMOOTHING.comment=决定阴影的锐利程度。§c[-]§r 降低此设置会增加阴影闪烁并影响性能。§e[*]§r 此设置仅在“实时阴影”设为低或更高时有效。
value.SHADOW_SMOOTHING.4=§a非常平滑
value.SHADOW_SMOOTHING.3=§a平滑
value.SHADOW_SMOOTHING.2=§c锐利 [-]
value.SHADOW_SMOOTHING.1=§c非常锐利 [-]

option.PIXELATED_SHADOWS=像素化阴影
option.PIXELATED_SHADOWS.comment=使太阳和月亮投射的阴影看起来像素化。

option.PIXELATED_BLOCKLIGHT=像素化方块光
option.PIXELATED_BLOCKLIGHT.comment=使光源方块投射的照明看起来像素化。

option.PIXELATED_AO=像素化边缘阴影
option.PIXELATED_AO.comment=使 Minecraft 原版环境光遮蔽看起来像素化。

option.PIXELATED_CLOUD_SHADOWS=像素化云阴影 §e[*]§r
option.PIXELATED_CLOUD_SHADOWS.comment=使云阴影比普通像素阴影更像素化。§e[*]§r 与其他像素化设置不同，此设置不遵循“像素化比例”设置。§e[*]§r 必须在云设置中启用云阴影，此功能才能工作。

option.PIXEL_SCALE=像素化比例
option.PIXEL_SCALE.comment=对纹理分辨率进行缩放。
value.PIXEL_SCALE.-2=0.25x
value.PIXEL_SCALE.-1=0.5x
value.PIXEL_SCALE.1=1x
value.PIXEL_SCALE.2=2x
value.PIXEL_SCALE.3=4x
value.PIXEL_SCALE.4=8x
value.PIXEL_SCALE.5=16x

option.BLOOM_ENABLED=§e泛光§r
option.BLOOM_ENABLED.comment=为明亮物体和湿度启用模糊光晕。§c[-]§r 此效果可能影响性能。
value.BLOOM_ENABLED.-1=关闭
value.BLOOM_ENABLED.1=§e开启

option.BLOOM_STRENGTH=泛光强度
option.BLOOM_STRENGTH.comment=决定明亮物体的光晕强度，以及雨/洞穴湿度产生的泛光。§c[-]§r 泛光过强会使画面比预期更模糊、更亮，尤其是在潮湿条件下。
value.BLOOM_STRENGTH.0.027=15%
value.BLOOM_STRENGTH.0.036=20%
value.BLOOM_STRENGTH.0.045=25%
value.BLOOM_STRENGTH.0.054=30%
value.BLOOM_STRENGTH.0.063=35%
value.BLOOM_STRENGTH.0.072=40%
value.BLOOM_STRENGTH.0.081=45%
value.BLOOM_STRENGTH.0.09=50%
value.BLOOM_STRENGTH.0.10=55%
value.BLOOM_STRENGTH.0.11=60%
value.BLOOM_STRENGTH.0.12=65%
value.BLOOM_STRENGTH.0.13=70%
value.BLOOM_STRENGTH.0.14=75%
value.BLOOM_STRENGTH.0.15=80% §c[-]
value.BLOOM_STRENGTH.0.16=85% §c[-]
value.BLOOM_STRENGTH.0.17=90% §c[-]
value.BLOOM_STRENGTH.0.18=95% §c[-]
value.BLOOM_STRENGTH.0.19=100% §c[-]
value.BLOOM_STRENGTH.0.21=110% §c[-]
value.BLOOM_STRENGTH.0.23=120% §c[-]
value.BLOOM_STRENGTH.0.25=130% §c[-]
value.BLOOM_STRENGTH.0.28=150% §c[-]
value.BLOOM_STRENGTH.0.32=180% §c[-]
value.BLOOM_STRENGTH.10.00=§c疯狂

option.BLOOM_SMOOTHING=泛光平滑 §e[*]§r
option.BLOOM_SMOOTHING.comment=在一段时间内平滑泛光变化以减少闪烁。§e[*]§r 泛光平滑可能导致类似 TAA 的拖影伪影。

option.IMAGE_SHARPENING=图像锐化
option.IMAGE_SHARPENING.comment=使用滤镜使图像更锐利。§c[-]§r 过度锐化可能导致锯齿、闪烁、噪点和微妙的亮度变化等视觉伪影。
value.IMAGE_SHARPENING.0=关闭
value.IMAGE_SHARPENING.1=1x
value.IMAGE_SHARPENING.2=2x
value.IMAGE_SHARPENING.3=3x
value.IMAGE_SHARPENING.4=4x
value.IMAGE_SHARPENING.5=5x
value.IMAGE_SHARPENING.6=6x §c[-]
value.IMAGE_SHARPENING.7=7x §c[-]
value.IMAGE_SHARPENING.8=8x §c[-]
value.IMAGE_SHARPENING.9=9x §c[-]
value.IMAGE_SHARPENING.10=10x §c[-]

option.LENSFLARE_MODE=§e镜头光晕§r
option.LENSFLARE_MODE.comment=朝向太阳或月亮时添加相机镜头反射效果。§c[-]§r 此效果可能严重影响性能。
value.LENSFLARE_MODE.0=关闭
value.LENSFLARE_MODE.1=§c仅太阳 - 圆形
value.LENSFLARE_MODE.2=§c太阳 & 月亮 - 圆形
value.LENSFLARE_MODE.3=§c仅太阳 - 方形
value.LENSFLARE_MODE.4=§c太阳 & 月亮 - 方形

option.LENSFLARE_I=镜头光晕强度
option.LENSFLARE_I.comment=调整镜头光晕效果的强度。

option.TAA_DEFINE=§e时间滤波§r
option.TAA_DEFINE.comment=启用时间抗锯齿，有助于平滑颗粒效果，通过降低某些较重效果的采样数来提高性能，并在设置得当的情况下减少锯齿。§c[-]§r：关闭会导致性能更差、效果质量更低，但配合极低光影设置时也可能提高性能。
value.TAA_DEFINE.-1=§a由 DQ 决定
value.TAA_DEFINE.0=§c关闭 [-]
value.TAA_DEFINE.1=开启 §a[+]

option.TAA_SMOOTHING=时间平滑
option.TAA_SMOOTHING.comment=调整时间滤波应用的平滑量。值越高，画面越模糊，但会减少闪烁和颗粒。站立不动时差异不明显。
value.TAA_SMOOTHING.2=低
value.TAA_SMOOTHING.3=中
value.TAA_SMOOTHING.4=高

option.TAA_JITTER=时间抖动 §e[*]§r
option.TAA_JITTER.comment=抖动有助于时间滤波更好地对图像进行抗锯齿，但也有一些缺点。§e[*]§r 较高的值会改善抗锯齿，但同时也会导致大量闪烁和模糊。§e[*]§r 完全抖动时建议使用高时间平滑。§c[-]§r 关闭抖动将消除抗锯齿收益。
value.TAA_JITTER.0=关闭 §c[-]
value.TAA_JITTER.1=低
value.TAA_JITTER.2=中
value.TAA_JITTER.3=完全 §e[*]

option.TAA_MOVEMENT_IMPROVEMENT_FILTER=Catmull-Rom 采样
option.TAA_MOVEMENT_IMPROVEMENT_FILTER.comment=通过使用更高级的采样方法减少时间滤波的模糊。
value.TAA_MOVEMENT_IMPROVEMENT_FILTER.0=关闭 §c[-]
value.TAA_MOVEMENT_IMPROVEMENT_FILTER.1=开启

option.FXAA_STRENGTH=FXAA 强度
option.FXAA_STRENGTH.comment=调整 FXAA 效果的强度。值越高，抗锯齿越好，但画面越模糊。
value.FXAA_STRENGTH.-1=关闭

option.FXAA_TAA_INTERACTION=移动时降低 FXAA
option.FXAA_TAA_INTERACTION.comment=相机移动时降低 FXAA 强度。值越高，画面越锐利，但闪烁也越多。
value.FXAA_TAA_INTERACTION.0=关闭
value.FXAA_TAA_INTERACTION.2=20
value.FXAA_TAA_INTERACTION.4=40
value.FXAA_TAA_INTERACTION.6=60
value.FXAA_TAA_INTERACTION.8=80
value.FXAA_TAA_INTERACTION.10=100

option.DISTANT_LIGHT_BOKEH=远处灯光散景
option.DISTANT_LIGHT_BOKEH.comment=通过在远处应用单像素模糊，使远处光源看起来分散。§a[+]§r 此效果受益于 IntegratedPBR+（可选），可调整远处光源以获得更好的外观。

option.MOTION_BLUR_EFFECT=§e运动模糊§r
option.MOTION_BLUR_EFFECT.comment=移动相机时对图像应用模糊。§c[-]§r 此效果可能影响性能。
value.MOTION_BLUR_EFFECT.-1=关闭
value.MOTION_BLUR_EFFECT.1=§e开启

option.MOTION_BLURRING_STRENGTH=运动模糊强度
option.MOTION_BLURRING_STRENGTH.comment=调整运动模糊的强度。

option.WORLD_BLUR=§e世界模糊§r
option.WORLD_BLUR.comment=启用世界模糊。距离模糊：根据与相机的距离，像雾一样应用模糊。景深：根据相机的焦点进行模糊。§c[-]§r 此效果可能严重影响性能。
value.WORLD_BLUR.-1=§a关闭
value.WORLD_BLUR.1=§c距离模糊
value.WORLD_BLUR.2=§c景深

option.WB_FOV_SCALED=FOV 缩放模糊
option.WB_FOV_SCALED.comment=根据相机视野缩放世界模糊。启用后，放大时世界模糊会更强。

option.WB_CHROMATIC=色差模糊
option.WB_CHROMATIC.comment=对模糊区域应用色差，在模糊区域分离不同颜色。

option.WB_ANAMORPHIC=变形模糊
option.WB_ANAMORPHIC.comment=在一个方向上拉伸模糊。§c[-]§r 此选项可能降低世界模糊的质量

option.WB_DOF_I=景深强度
option.WB_DOF_FOCUS=景深焦点
option.WB_DOF_FOCUS.comment=决定相机的对焦距离。自动：焦点会根据屏幕中心点调整。亮度：焦点由视频设置中的“亮度”滑块决定。
value.WB_DOF_FOCUS.-1=亮度 §e[*]
value.WB_DOF_FOCUS.0=自动

option.WB_DB_DAY_I=距离模糊 - 白天
option.WB_DB_NIGHT_I=距离模糊 - 夜间 & 室内
option.WB_DB_RAIN_I=距离模糊 - 雨 & 雪
option.WB_DB_WATER_I=距离模糊 - 水下
option.WB_DB_NETHER_I=距离模糊 - 下界
option.WB_DB_END_I=距离模糊 - 末地

option.VIGNETTE_R=暗角
option.VIGNETTE_R.comment=在屏幕边缘应用变暗效果。

option.CHROMA_ABERRATION=色差
option.CHROMA_ABERRATION.comment=在屏幕边缘分离不同颜色。§c[-]§r 色差可能让画面感觉模糊；不建议在游戏中使用高值。
value.CHROMA_ABERRATION.4=4 §c[-]
value.CHROMA_ABERRATION.5=5 §c[-]
value.CHROMA_ABERRATION.6=6 §c[-]
value.CHROMA_ABERRATION.7=7 §c[-]
value.CHROMA_ABERRATION.8=8 §c[-]

option.IPBR_EMISSIVE_MODE=IPBR+ 自发光模式
option.IPBR_EMISSIVE_MODE.comment=决定 IntegratedPBR+ 中自发光的处理方式。选择 labPBR 或 seuspbr 选项允许兼容资源包完全覆盖带有镜面纹理方块的 IPBR+ 自发光。§c[-]§r 除非你清楚自己在做什么，否则不建议更改此设置。
value.IPBR_EMISSIVE_MODE.1=仅 IPBR+
value.IPBR_EMISSIVE_MODE.3=labPBR > IPBR+
value.IPBR_EMISSIVE_MODE.2=seuspbr > IPBR+

option.IPBR_COMPAT_MODE_DEFINE=IPBR+ 兼容模式
option.IPBR_COMPAT_MODE_DEFINE.comment=更改某些 IPBR+ 功能的计算方式，使其不那么激进，以减少与资源包或模组的问题。

option.IPBR_PARTICLE_FEATURES=IPBR+ 粒子功能
option.IPBR_PARTICLE_FEATURES.comment=为粒子启用若干功能，包括发光的岩浆粒子和颜色更好的水粒子等。

option.FANCY_GLASS=改进玻璃 §c[-]§r
option.FANCY_GLASS.comment=通过为普通玻璃添加半透明层来改进它。§c[-]§r 在较旧的 Iris 版本上无效。§e[*]§r RP 支持选项必须设为 Integrated PBR+。

option.GREEN_SCREEN_LIME=绿幕黄绿色方块
option.GREEN_SCREEN_LIME.comment=将“黄绿色混凝土”、“黄绿色羊毛”和“黄绿色地毯”变成用于视频编辑的绿幕。提示 1：关闭“泛光”选项以改善分离效果。提示 2：在黄绿色地毯下方放置光源以照明。提示 3：你可以关闭抗锯齿（FXAA）并将性能设置中的细节质量设为土豆，以禁用所有过滤并获得像素级完美的分离效果。

option.MIRROR_TINTED_GLASS=镜面染色玻璃
option.MIRROR_TINTED_GLASS.comment=提高染色玻璃方块的反光性和不透明度。启用世界空间反射以获得最佳效果。§c[-]§r 一般游戏中不建议使用 100% 镜面，因为这会让许多反射问题变得非常明显。
value.MIRROR_TINTED_GLASS.0=关闭
value.MIRROR_TINTED_GLASS.35=35% 镜面
value.MIRROR_TINTED_GLASS.70=70% 镜面
value.MIRROR_TINTED_GLASS.100=100% 镜面 §c[-]

option.MORE_REFLECTIVE_DISTANT_GLASS=更反光的远处玻璃
option.MORE_REFLECTIVE_DISTANT_GLASS.comment=提高远处玻璃的反光性和不透明度，使带玻璃窗的建筑看起来更好。

option.HIDE_ARMOR=隐藏盔甲 §e[*]§r
option.HIDE_ARMOR.comment=隐藏玩家或所有实体穿着的盔甲和鞘翅。鞘翅仅在飞行时显示。§e[*]§r 此设置仅在 Iris 上有效。§e[*]§r 如果其他穿着盔甲的实体离主玩家非常近，“在主玩家上”选项可能看起来很乱。
value.HIDE_ARMOR.0=关闭
value.HIDE_ARMOR.1=在主玩家上 §e[*]§r
value.HIDE_ARMOR.2=在所有实体上

option.HAND_SWAYING=手部摇摆
option.HAND_SWAYING.comment=为玩家手部添加缓慢移动以模拟呼吸动画。
value.HAND_SWAYING.0=关闭
value.HAND_SWAYING.1=微妙
value.HAND_SWAYING.2=正常
value.HAND_SWAYING.3=强烈

option.LESS_LAVA_FOG=岩浆或雪内更少的雾
option.LESS_LAVA_FOG.comment=减少岩浆雾和细雪雾以提高在其中的可见度。

option.REDUCE_CLOSE_PARTICLES=减少近距离粒子
option.REDUCE_CLOSE_PARTICLES.comment=降低靠近相机的粒子的不透明度以提高可见度。

option.SNOWY_WORLD=雪世界
option.SNOWY_WORLD.comment=使整个世界被雪覆盖。

option.SHOW_LIGHT_LEVEL=显示光照等级
option.SHOW_LIGHT_LEVEL.comment=在主世界：黄色表示夜间怪物可以生成，红色表示怪物随时可以生成。在下界或末地：黄色表示某些怪物可以生成，红色表示所有怪物都可以生成。§e[*]§r 禁用平滑光照以获得精确结果。
value.SHOW_LIGHT_LEVEL.0=关闭
value.SHOW_LIGHT_LEVEL.1=手持蜘蛛眼
value.SHOW_LIGHT_LEVEL.2=手持光源
value.SHOW_LIGHT_LEVEL.3=始终开启

option.COLOR_CODED_PROGRAMS=颜色编码程序 §c[-]§r
option.COLOR_CODED_PROGRAMS.comment=显示正在使用哪些着色器程序来渲染几何体。§c[-]§r 此选项仅用于开发目的，不应在游戏中使用。§e[*]§r 颜色值可在光影包文件中找到：shaders/lib/misc/colorCodedPrograms.glsl

option.GLOWING_COLORED_PARTICLES=强制发光粒子 §c[-]§r
option.GLOWING_COLORED_PARTICLES.comment=使所有技术上“有颜色”的粒子变为自发光。§c[-]§r 不建议在一般游戏中使用此选项，因为它会让许多由本不该发光的材质制成的粒子发光。

option.CAVE_LIGHTING=洞穴照明倍增器
option.CAVE_LIGHTING.comment=为没有天空光的区域添加额外照明。§e[*]§r 洞穴照明也受视频设置中的“亮度”滑块影响。§c[-]§r 大幅更改此设置会破坏照明平衡。

option.AMBIENT_MULT=阴影光倍增器
option.AMBIENT_MULT.comment=决定阴影中看到的环境照明量。§c[-]§r 大幅更改此设置会破坏照明平衡。

option.PLAYER_SHADOW=玩家阴影 §e[*]§r
option.PLAYER_SHADOW.comment=决定玩家是否投射阴影。§e[*]§r 此设置仅在 Iris 上完全有效。§e[*]§r 如果“实时阴影”为关闭，此设置将被禁用。
value.PLAYER_SHADOW.-1=关闭
value.PLAYER_SHADOW.1=开启

option.LEAF_SHADOW_OPTIMISATION_DEFINE=§e树叶阴影优化§r
option.LEAF_SHADOW_OPTIMISATION_DEFINE.comment=禁用较暗区域中树叶和藤蔓的阴影以提升性能。§c[-]§r 此优化的主要缺点是会破坏某些精致树叶资源包的照明。§e[*]§r “由 DQ 决定”表示此设置由性能设置中的“细节质量”决定，除非你手动更改。
value.LEAF_SHADOW_OPTIMISATION_DEFINE.-1=§a由 DQ 决定
value.LEAF_SHADOW_OPTIMISATION_DEFINE.0=§c关闭
value.LEAF_SHADOW_OPTIMISATION_DEFINE.1=§a开启

option.SKY_EFFECT_REFLECTION_DEFINE=§e天空效果反射§r
option.SKY_EFFECT_REFLECTION_DEFINE.comment=使反射中可见天空效果，如云、星星和北极光。“开启 - 水”选项会在水和半透明反射上启用天空效果，而“开启 - 完整”还会在方块反射上启用。§e[*]§r “由 DQ 决定”表示此设置由性能设置中的“细节质量”决定，除非你手动更改。
value.SKY_EFFECT_REFLECTION_DEFINE.-1=§a由 DQ 决定
value.SKY_EFFECT_REFLECTION_DEFINE.0=§a关闭
value.SKY_EFFECT_REFLECTION_DEFINE.1=§c开启 - 水
value.SKY_EFFECT_REFLECTION_DEFINE.2=§4§l§n§o开启 - 完整

option.GENERATED_NORMALS=生成法线
option.GENERATED_NORMALS.comment=为表面添加自动生成的凹凸细节。§e[*]§r RP 支持选项必须设为 Integrated PBR+。§e[*]§r 与某些使用非标准分辨率纹理的资源包或模组搭配时可能看起来怪异。

option.COATED_TEXTURES=涂层纹理
option.COATED_TEXTURES.comment=为纹理添加自动生成的灰尘细节。§e[*]§r RP 支持选项必须设为 Integrated PBR+。§e[*]§r 与某些使用非标准分辨率纹理的资源包或模组搭配时可能看起来怪异。

option.ENTITY_GN_AND_CT=允许实体上的 GN & CT
option.ENTITY_GN_AND_CT.comment=决定生成法线和涂层纹理是否可以出现在实体上。§e[*]§r 如果主 GN 或 CT 选项已禁用，这不会在实体上启用 GN 或 CT。

option.GENERATED_NORMAL_MULT=生成法线强度
option.GENERATED_NORMAL_MULT.comment=调整表面上自动生成凹凸细节的强度。

option.GENERATED_NORMAL_RES=生成法线分辨率
option.GENERATED_NORMAL_RES.comment=调整表面上自动生成凹凸细节的分辨率/大小。§e[*]§r 注意，GN 分辨率还取决于每个纹理自身的分辨率，这意味着资源包或模组可能会搞乱不同方块上 GN 的分辨率。

option.COATED_TEXTURE_MULT=涂层纹理强度
option.COATED_TEXTURE_MULT.comment=调整纹理上自动生成灰尘细节的强度。

option.GLOWING_ORE_MASTER=§e启用发光矿石
option.GLOWING_ORE_MASTER.comment=启用发光矿石功能。§e[*]§r 选择“按风格设置”仅在“视觉风格”设为“Unbound”时启用发光矿石。§e[*]§r 如果此选项未启用，下面的设置将无效。
value.GLOWING_ORE_MASTER.0=关闭
value.GLOWING_ORE_MASTER.1=按风格设置
value.GLOWING_ORE_MASTER.2=§a开启

option.GLOWING_ORE_MULT=矿石发光强度
option.GLOWING_ORE_MULT.comment=决定发光矿石的发光强度。

option.GLOWING_ORE_IRON=发光铁矿石
option.GLOWING_ORE_GOLD=发光金矿石
option.GLOWING_ORE_COPPER=发光铜矿石
option.GLOWING_ORE_REDSTONE=发光红石矿石 §e[*]§r
option.GLOWING_ORE_REDSTONE.comment=§e[*]§r 无论此设置如何，所有“激活”的红石矿石仍会发光。
option.GLOWING_ORE_LAPIS=发光青金石矿石
option.GLOWING_ORE_EMERALD=发光绿宝石矿石
option.GLOWING_ORE_DIAMOND=发光钻石矿石
option.GLOWING_ORE_NETHERQUARTZ=发光下界石英矿石
option.GLOWING_ORE_NETHERGOLD=发光下界金矿石
option.GLOWING_ORE_GILDEDBLACKSTONE=发光镶金黑石
option.GLOWING_ORE_ANCIENTDEBRIS=发光远古残骸
option.GLOWING_ORE_MODDED=发光模组矿石 §e[*]§r
option.GLOWING_ORE_MODDED.comment=§e[*]§r 你可以将模组矿石 ID 添加到“Complementary-->shaders-->block.properties”文件中使它们发光。你可以使用记事本等任何文本编辑器打开 block.properties，然后在“block.10024=”旁边添加模组矿石方块 ID。

option.GLOWING_AMETHYST=发光紫水晶
value.GLOWING_AMETHYST.0=关闭
value.GLOWING_AMETHYST.1=水晶
value.GLOWING_AMETHYST.2=水晶 & 方块

option.GLOWING_LICHEN=发光发光地衣
value.GLOWING_LICHEN.0=关闭
value.GLOWING_LICHEN.1=在封闭区域
value.GLOWING_LICHEN.2=始终

option.EMISSIVE_REDSTONE_BLOCK=发光红石块

option.EMISSIVE_LAPIS_BLOCK=发光青金石块

option.GLOWING_ARMOR_TRIM=发光盔甲纹饰 §e[*]§r
option.GLOWING_ARMOR_TRIM.comment=使盔甲纹饰自发光。§e[*]§r 此功能仅在 Iris 上有效，因为 Optifine 不支持盔甲纹饰检测。

option.NORMAL_MAP_STRENGTH=法线贴图强度
option.NORMAL_MAP_STRENGTH.comment=调整表面上凹凸细节的强度。§e[*]§r RP 支持选项必须设为 labPBR/seuspbr，并且必须使用兼容资源包。

option.CUSTOM_EMISSION_INTENSITY=自定义发光强度
option.CUSTOM_EMISSION_INTENSITY.comment=调整发光表面的强度。§e[*]§r RP 支持选项必须设为 labPBR/seuspbr，并且必须使用兼容资源包。

option.POM=§e视差遮蔽映射§r
option.POM.comment=在表面上启用 3D 效果。§c[-]§r 此效果可能严重影响性能。§e[*]§r RP 支持选项必须设为 labPBR/seuspbr，并且必须使用兼容资源包。
value.POM.false=关闭
value.POM.true=开启 §c[-]

option.POM_DEPTH=POM 深度
option.POM_DEPTH.comment=调整视差遮蔽映射的深度。§e[*]§r RP 支持选项必须设为 labPBR/seuspbr，并且必须使用兼容资源包。

option.POM_QUALITY=§ePOM 质量§r
option.POM_QUALITY.comment=调整视差遮蔽映射的锐利度/准确性。§c[-]§r 高于 200 的值可能严重影响性能。§e[*]§r 低于 100 的值会强制“POM 照明模式”为“平滑”。§e[*]§r RP 支持选项必须设为 labPBR/seuspbr，并且必须使用兼容资源包。
value.POM_QUALITY.16=16 §e[*]
value.POM_QUALITY.32=32 §e[*]
value.POM_QUALITY.64=64 §e[*]
value.POM_QUALITY.256=256 §c[-]
value.POM_QUALITY.512=512 §c[-]

option.POM_DISTANCE=§ePOM 距离§r
option.POM_DISTANCE.comment=调整视差遮蔽映射的计算距离。§e[*]§r 建议将此值保持在 50 以下以获得小幅性能提升。§e[*]§r RP 支持选项必须设为 labPBR/seuspbr，并且必须使用兼容资源包。
value.POM_DISTANCE.64=64 §e[*]
value.POM_DISTANCE.128=128 §e[*]
value.POM_DISTANCE.256=256 §e[*]
value.POM_DISTANCE.512=512 §e[*]
value.POM_DISTANCE.1024=1024 §e[*]

option.POM_LIGHTING_MODE=POM 照明模式
option.POM_LIGHTING_MODE.comment=调整受 POM 影响表面的照明风格。锐利：POM 墙壁如果不朝向光源就不会获得光照。平滑：POM 墙壁仍会像不是墙壁一样获得光照。§e[*]§r 如果 POM 质量设为低于 100，此选项会被强制为“平滑”。
value.POM_LIGHTING_MODE.1=平滑
value.POM_LIGHTING_MODE.2=锐利

option.POM_ALLOW_CUTOUT=§e镂空表面上的 POM §c[-]§r
option.POM_ALLOW_CUTOUT.comment=使 POM 能够作用于镂空方块部分（如树叶的缝隙）。§c[-]§r 此效果可能严重影响性能。

option.DIRECTIONAL_BLOCKLIGHT=§e方向性方块光§r
option.DIRECTIONAL_BLOCKLIGHT.comment=根据表面法线为方块光添加深度。§c[-]§r 在某些情况下可能导致视觉伪影。§c[-]§r 此效果可能影响性能。§e[*]§r RP 支持选项必须设为 labPBR/seuspbr，并且必须使用兼容资源包。
value.DIRECTIONAL_BLOCKLIGHT.0=关闭
value.DIRECTIONAL_BLOCKLIGHT.3=微妙 §c[-]
value.DIRECTIONAL_BLOCKLIGHT.7=正常 §c[-]
value.DIRECTIONAL_BLOCKLIGHT.11=强烈 §c[-]

option.HELD_LIGHTING_MODE=动态手持照明
option.HELD_LIGHTING_MODE.comment=允许手持光源向场景投射光照。
value.HELD_LIGHTING_MODE.0=关闭
value.HELD_LIGHTING_MODE.1=微妙
value.HELD_LIGHTING_MODE.2=正常

option.BLOCKLIGHT_FLICKERING=方块光闪烁
option.BLOCKLIGHT_FLICKERING.comment=为方块投射的光照添加闪烁效果。
value.BLOCKLIGHT_FLICKERING.0=关闭

option.WAVING_SPEED=波动速度
option.WAVING_SPEED.comment=调整波动效果发生的速度。

option.WAVING_I=波动强度
option.WAVING_I.comment=调整方块波动时移动的程度。§c[-]§r 波动强度过大可能导致波动方块穿入和穿出其他方块。
value.WAVING_I.1.25=1.25 §c[-]
value.WAVING_I.1.50=1.50 §c[-]
value.WAVING_I.1.75=1.75 §c[-]
value.WAVING_I.2.00=2.00 §c[-]
value.WAVING_I.50.0=§c疯狂

option.NO_WAVING_INDOORS=封闭区域不波动
option.NO_WAVING_INDOORS.comment=使用天空光防止方块在封闭区域中波动。§c[-]§r 启用此设置可能导致某些资源包或模组出现问题。

option.WAVING_I_RAIN_MULT=§e波动雨天倍增器§r
option.WAVING_I_RAIN_MULT.comment=在下雨时乘以波动的速度和强度。§c[-]§r 波动强度过大可能导致波动方块穿入和穿出其他方块。§c[-]§r 此设置提高到 100 以上时可能影响性能。
value.WAVING_I.125=125 §c[-]
value.WAVING_I.150=150 §c[-]
value.WAVING_I.175=175 §c[-]
value.WAVING_I.200=200 §c[-]

option.WAVING_FOLIAGE=波动草
option.WAVING_FOLIAGE.comment=为草和其他类似植被添加移动以模拟风。

option.WAVING_LEAVES=波动树叶
option.WAVING_LEAVES.comment=为树叶添加移动以模拟风。

option.WAVING_LAVA=波动岩浆纹理
option.WAVING_LAVA.comment=为岩浆添加持续移动。§e[*]§r 岩浆波动特别不受“封闭区域不波动”设置影响。

option.WAVING_LILY_PAD=波动睡莲 §c[-]§r
option.WAVING_LILY_PAD.comment=为睡莲和青蛙卵添加移动以模拟水波冲击。§c[-]§r 这会导致含水方块上的睡莲变得不可见

option.WAVING_WATER_VERTEX=波动水面高度
option.WAVING_WATER_VERTEX.comment=为水的位置添加移动以模拟风。§e[*]§r 此选项与“水面波浪强度”设置无关。

option.WATER_NOISE_COLORING=波动水面亮度
option.WATER_NOISE_COLORING.comment=为海洋添加轻微颜色变化，使其看起来更有波浪感。§e[*]§r “由 DQ 决定”表示此设置由性能设置中的“细节质量”决定，除非你手动更改。
value.WATER_NOISE_COLORING.-1=§a由 DQ 决定
value.WATER_NOISE_COLORING.0=§a关闭
value.WATER_NOISE_COLORING.1=§c开启

option.WAVING_RAIN=波动雨/雪纹理
option.WAVING_RAIN.comment=为落下的雨和雪纹理添加移动，使其看起来更动态。

option.SPECIAL_PORTAL_EFFECT=特殊传送门效果
option.SPECIAL_PORTAL_EFFECT.comment=为下界传送门、末地传送门和末地折跃门添加特殊动画和发光。
value.SPECIAL_PORTAL_EFFECT.0=关闭
value.SPECIAL_PORTAL_EFFECT.1=末地传送门
value.SPECIAL_PORTAL_EFFECT.2=下界传送门
value.SPECIAL_PORTAL_EFFECT.3=完整

option.REFLECTION_RES=§e反射分辨率§r
option.REFLECTION_RES.comment=更改方块上 PBR 反射（以及如果你启用了该设置的世界空间反射）的分辨率以提升性能。§c[-]§r “完整”分辨率反射在某些情况下对性能的影响远超预期。§e[*]§r 此功能在 Optifine 上无效。
value.REFLECTION_RES.1.0=§4§l§n§o完整
value.REFLECTION_RES.0.5=§a一半

option.WORLD_OUTLINE=§e世界轮廓§r
option.WORLD_OUTLINE.comment=在方块周围添加明亮轮廓。§c[-]§r 此效果可能影响性能。

option.WORLD_OUTLINE_THICKNESS=§e世界轮廓厚度§r
option.WORLD_OUTLINE_THICKNESS.comment=决定世界轮廓效果的厚度。§c[-]§r 提高此设置可能影响性能。

option.WORLD_OUTLINE_I=世界轮廓亮度
option.WORLD_OUTLINE_I.comment=决定世界轮廓效果的强度。

option.WORLD_OUTLINE_ON_ENTITIES=实体上的世界轮廓
option.WORLD_OUTLINE_ON_ENTITIES.comment=决定世界轮廓效果是否应用于实体。§c[-]§r 此设置与某些自定义 PBR 资源包可能无法完美配合。

option.WORLD_OUTLINE_SCALED=距离缩放世界轮廓
option.WORLD_OUTLINE_SCALED.comment=使世界轮廓的大小根据距离缩放。

option.DARK_OUTLINE=§e暗色轮廓§r
option.DARK_OUTLINE.comment=在方块周围添加暗色轮廓。§c[-]§r 此效果可能影响性能。

option.DARK_OUTLINE_THICKNESS=§e暗色轮廓厚度§r
option.DARK_OUTLINE_THICKNESS.comment=决定暗色轮廓效果的厚度。§c[-]§r 提高此设置可能影响性能。

option.RAIN_PUDDLES=雨坑
option.RAIN_PUDDLES.comment=在下雨时向地形添加水坑。§e[*]§r 必须启用“方块反射质量”才能生效。§e[*]§r 如果屋顶由玻璃制成，雨坑可能会出现在室内，但启用“高级颜色追踪”系统后此问题会得到修复。
value.RAIN_PUDDLES.0=§a关闭
value.RAIN_PUDDLES.1=§c雨中水坑
value.RAIN_PUDDLES.2=§c雨中全覆盖
value.RAIN_PUDDLES.3=§c始终水坑
value.RAIN_PUDDLES.4=§c始终全覆盖

option.UNDERWATER_DISTORTION=水下扭曲
option.UNDERWATER_DISTORTION.comment=当相机在水中时，为屏幕添加微妙的折射。

option.SELECT_OUTLINE=选择轮廓
option.SELECT_OUTLINE.comment=决定方块选择轮廓的颜色。
value.SELECT_OUTLINE.0=关闭
value.SELECT_OUTLINE.1=默认
value.SELECT_OUTLINE.2=彩虹
value.SELECT_OUTLINE.3=选择颜色
value.SELECT_OUTLINE.4=多变

option.SELECT_OUTLINE_AUTO_HIDE=自动隐藏选择轮廓
option.SELECT_OUTLINE_AUTO_HIDE.comment=如果玩家主手没有持有任何物品，则隐藏方块选择轮廓。

option.SELECT_OUTLINE_I=SO 亮度
option.SELECT_OUTLINE_R=SO 红色
option.SELECT_OUTLINE_G=SO 绿色
option.SELECT_OUTLINE_B=SO 蓝色

option.MOON_PHASE_INF_LIGHT=月相夜间照明
option.MOON_PHASE_INF_LIGHT.comment=启用不同月相改变夜间照明亮度。

option.MOON_PHASE_INF_ATMOSPHERE=月相夜间大气
option.MOON_PHASE_INF_ATMOSPHERE.comment=启用不同月相改变夜间大气亮度。

option.MOON_PHASE_INF_REFLECTION=月相月亮反射
option.MOON_PHASE_INF_REFLECTION.comment=启用不同月相改变月亮反射的亮度。

option.MOON_PHASE_FULL=满月强度
option.MOON_PHASE_FULL.comment=调整满月阶段（最亮阶段）的月相影响。

option.MOON_PHASE_PARTIAL=部分月相强度
option.MOON_PHASE_PARTIAL.comment=调整满月和暗月之间所有月相阶段的月相影响。这是你在 Minecraft 中最常看到的月相。

option.MOON_PHASE_DARK=暗月强度
option.MOON_PHASE_DARK.comment=调整新月（最暗阶段）的月相影响。

option.CONNECTED_GLASS_EFFECT=连接玻璃
option.CONNECTED_GLASS_EFFECT.comment=使所有类型的玻璃相互连接。§e[*]§r 此功能仅在性能设置中启用高级颜色追踪且系统支持时有效。§e[*]§r 如果安装了“Continuity”模组，此功能会自动禁用。

option.PORTAL_EDGE_EFFECT=发光传送门边缘
option.PORTAL_EDGE_EFFECT.comment=为末地传送门和下界传送门添加自发光边框效果。§e[*]§r 此功能仅在性能设置中启用高级颜色追踪且系统支持时有效。

option.PUDDLE_VOXELIZATION=修复玻璃下雨坑
option.PUDDLE_VOXELIZATION.comment=启用雨坑设置时，防止玻璃屋顶的封闭区域形成雨坑。§e[*]§r 此功能仅在启用高级颜色追踪且细节质量为高或更高时有效。

option.COLORED_CANDLE_LIGHT=彩色蜡烛照明
option.COLORED_CANDLE_LIGHT.comment=使蜡烛投射的光与其底座颜色相同。§e[*]§r 去饱和的蜡烛颜色变体将继续使用通常的火焰颜色。

option.COLORED_LIGHT_SATURATION=彩色照明饱和度
option.COLORED_LIGHT_SATURATION.comment=调整高级颜色追踪产生的颜色的饱和度，包括火把 §e[*]§r 不建议更改此值，因为视觉效果在默认饱和度下设计得最平衡。

option.ACT_FIRE_COLOR_WARMNESS=火把/火焰颜色温暖度
option.ACT_FIRE_COLOR_WARMNESS.comment=启用高级颜色追踪时，调整火把/火焰/灯笼光颜色的温暖度。注意，颜色也受“彩色照明饱和度”设置影响。§e[*]§r 不建议将此值更改超过一点点，因为视觉效果在默认水平下设计得最平衡。
value.ACT_FIRE_COLOR_WARMNESS.100=正常

option.COLORED_LIGHT_FOG=§e彩色光雾§r
option.COLORED_LIGHT_FOG.comment=为场景添加体积方块光雾，在夜间或地下最明显。§e[*]§r 此功能仅在性能设置中启用高级颜色追踪且系统支持时有效。§c[-]§r 此效果可能严重影响性能。

option.COLORED_LIGHT_FOG_I=光雾强度
option.COLORED_LIGHT_FOG_I.comment=决定彩色光雾的亮度。

option.COLORED_DYNAMIC_LIGHTING=§e彩色动态照明 [*]§r
option.COLORED_DYNAMIC_LIGHTING.comment=允许动态光源（如掉落在地上的火把物品）投射彩色照明。§e[*]§r 此功能仅在性能设置中启用“高级颜色追踪”和“实体阴影”（针对常规实体）时有效。§c[-]§r 此效果可能影响性能。

option.LIGHT_COLOR_MULTS=§e照明颜色倍增器
option.LIGHT_COLOR_MULTS.comment=允许自定义所有表面上看到的照明颜色。

option.ATM_COLOR_MULTS=§e大气颜色倍增器
option.ATM_COLOR_MULTS.comment=允许自定义主要出现在天空和雾中的大气颜色。

option.LIGHT_MORNING_R=照明红色倍增器
option.LIGHT_MORNING_G=照明绿色倍增器
option.LIGHT_MORNING_B=照明蓝色倍增器
option.LIGHT_MORNING_I=照明强度倍增器
option.ATM_MORNING_R=大气红色倍增器
option.ATM_MORNING_G=大气绿色倍增器
option.ATM_MORNING_B=大气蓝色倍增器
option.ATM_MORNING_I=大气强度倍增器
option.LIGHT_NOON_R=照明红色倍增器
option.LIGHT_NOON_G=照明绿色倍增器
option.LIGHT_NOON_B=照明蓝色倍增器
option.LIGHT_NOON_I=照明强度倍增器
option.ATM_NOON_R=大气红色倍增器
option.ATM_NOON_G=大气绿色倍增器
option.ATM_NOON_B=大气蓝色倍增器
option.ATM_NOON_I=大气强度倍增器
option.LIGHT_NIGHT_R=照明红色倍增器
option.LIGHT_NIGHT_G=照明绿色倍增器
option.LIGHT_NIGHT_B=照明蓝色倍增器
option.LIGHT_NIGHT_I=照明强度倍增器
option.ATM_NIGHT_R=大气红色倍增器
option.ATM_NIGHT_G=大气绿色倍增器
option.ATM_NIGHT_B=大气蓝色倍增器
option.ATM_NIGHT_I=大气强度倍增器
option.LIGHT_RAIN_R=照明红色倍增器
option.LIGHT_RAIN_G=照明绿色倍增器
option.LIGHT_RAIN_B=照明蓝色倍增器
option.LIGHT_RAIN_I=照明强度倍增器
option.ATM_RAIN_R=大气红色倍增器
option.ATM_RAIN_G=大气绿色倍增器
option.ATM_RAIN_B=大气蓝色倍增器
option.ATM_RAIN_I=大气强度倍增器
option.LIGHT_NETHER_R=照明红色倍增器
option.LIGHT_NETHER_G=照明绿色倍增器
option.LIGHT_NETHER_B=照明蓝色倍增器
option.LIGHT_NETHER_I=照明强度倍增器
option.ATM_NETHER_R=大气红色倍增器
option.ATM_NETHER_G=大气绿色倍增器
option.ATM_NETHER_B=大气蓝色倍增器
option.ATM_NETHER_I=大气强度倍增器
option.LIGHT_END_R=照明红色倍增器
option.LIGHT_END_G=照明绿色倍增器
option.LIGHT_END_B=照明蓝色倍增器
option.LIGHT_END_I=照明强度倍增器
option.ATM_END_R=大气红色倍增器
option.ATM_END_G=大气绿色倍增器
option.ATM_END_B=大气蓝色倍增器
option.ATM_END_I=大气强度倍增器

option.XLIGHT_R=方块光红色倍增器
option.XLIGHT_G=方块光绿色倍增器
option.XLIGHT_B=方块光蓝色倍增器
option.XLIGHT_I=方块光强度

option.XLIGHT_CURVE=方块光对比度
option.XLIGHT_CURVE.comment=调整方块光强度随距离光源变远而衰减的速度。
```
