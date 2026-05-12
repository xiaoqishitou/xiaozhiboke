<template>
  <div class="device-list">
    <div class="title">{{ title }}</div>
    <div class="device-list-inner">
      <div class="device-item-wrap intersection-observer" v-for="(item, index) in devices" :key="item.id || index">
        <div class="device-item">
          <div class="device-item-inner">
            <div class="cover">
              <div class="cover-inner">
                <LImg :src="item.img" />
              </div>
            </div>
            <div class="content">
              <div class="name text line-1-ellipsis">{{ item.name }}</div>
              <div class="params line-1-ellipsis">{{ item.params }}</div>
              <div class="desc line-3-ellipsis">{{ item.remark }}</div>
              <div class="price-time">
                <div class="time">购买时间：{{ item.time }}</div>
                <div class="price">￥ {{ item.price || 0 }}元</div>
              </div>
              <div class="operation">
                <div class="left">
                  <div v-if="item.url" class="btn pointer" @click="emit('detail', item.url)">详情</div>
                </div>
                <div class="btn pointer" @click="emit('comment', item)">评论</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
interface DeviceItem {
  id?: number;
  img: string;
  name: string;
  params: string;
  remark: string;
  time: string;
  price: string;
  url?: string;
  isWeekout: number;
}

const props = defineProps<{
  title: string;
  devices: DeviceItem[];
}>();

const emit = defineEmits<{
  (e: 'detail', url: string): void;
  (e: 'comment', item: DeviceItem): void;
}>();
</script>

<style lang="scss" scoped>
.device-list {
  background-color: var(--bg-content-color);
  border-radius: var(--border-radius-2);
  overflow: hidden;

  .title {
    font-size: 20px;
    font-weight: 600;
    color: var(--text-color);
    padding: 20px 20px 0px 13px;
  }

  .device-list-inner {
    padding: 10px 0 10px 0;
    display: flex;
    flex-wrap: wrap;

    .device-item-wrap {
      width: 280px;
      margin: 10px 13px;
      border-radius: var(--border-radius-2);
      box-shadow: 1px 1px 3px rgba(0, 0, 0, 0.2);
      overflow: hidden;
      border: 1px solid var(--card-border-color);

      .device-item {
        background-color: var(--msg-bg-color);

        .device-item-inner {
          &:hover {
            .cover-inner {
              transform: scale(1.1);
            }
          }
          .cover {
            height: 180px;
            width: 100%;
            background-color: transparent;
            overflow: hidden;
            .cover-inner {
              transition: all 0.5s ease-in-out;
            }
          }

          .content {
            padding: 8px 16px 16px;

            .name {
              font-size: 18px;
              font-weight: 700;
              line-height: 1;
              margin-bottom: 8px;
              width: fit-content;
              color: var(--text-color);
            }

            .params {
              line-height: 1;
              margin-bottom: 12px;
              color: var(--text-color-2);
            }

            .desc {
              line-height: 20px;
              color: var(--text-color-2);
              height: 60px;
              font-size: 14px;
            }

            .operation {
              display: flex;
              justify-content: space-between;
              margin-top: 10px;

              .btn {
                padding: 4px 8px;
                display: inline-block;
                text-align: center;
                border-radius: var(--border-radius-1);
                background-color: var(--bg-content-color-2);
                color: var(--text-color);
                transition: all 0.3s ease-in-out;
                border: 1px solid var(--card-border-color);
                &:hover {
                  background-color: var(--theme-light-color-3);
                  border: 1px solid var(--theme-color);
                  color: #fff;
                }
              }
            }
          }
          .price-time {
            color: var(--text-color-2);
            margin-top: 10px;
            display: flex;
            justify-content: space-between;
          }
        }
      }
    }
  }
}

/* 移动端样式 */
.m-page-container-wrap {
  .device-list {
    .device-item-wrap {
      width: 100% !important;
      margin: 10px 10px !important;
    }
  }
}
</style>
