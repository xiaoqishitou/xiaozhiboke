<!-- src/views/about/friends/FriendListSection.vue -->
<template>
  <div class="friend-list-wrap">
    <div class="content-title">{{ title }}</div>

    <div class="friend-list" v-if="friends.length > 0">
      <div
        class="friend-item pointer intersection-observer hover-shadow kbn-custom"
        :data-tip="`想要前往 「${item.name}」 的小站吗？`"
        @click="$emit('click', item, status)"
        v-for="(item, index) in friends"
        :key="item.id || index">
        <div class="friend-item-bg" :style="{ backgroundImage: 'url(' + item.logo + ')' }"></div>
        <div class="friend-item-img">
          <img :src="item.logo" :alt="item.name" />
          <div class="status" :class="status"></div>
        </div>
        <div class="friend-info-wrap">
          <div class="friend-item-title">
            <span>{{ item.name }}</span>
          </div>
          <div class="friend-item-content">
            <span>{{ item.profile }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="friend-list-empty" v-else>
      <Empty style="padding: 0" :text="emptyText" :loadingText="'正在加载中...'" :loading="loading" />
    </div>
  </div>
</template>

<script lang="ts" setup>
defineProps<{
  title: string;
  friends: any[];
  status: string;
  loading?: boolean;
  emptyText?: string;
}>();

defineEmits(['click']);
</script>

<style lang="scss" scoped>
.friend-list-wrap {
  margin-top: 20px;
  padding: 10px;
  background-color: var(--bg-content-color);
  border-radius: var(--border-radius-2);

  .content-title {
    font-size: 16px;
    font-weight: bold;
    line-height: 40px;
    padding-left: 10px;
  }

  .friend-list {
    display: flex;
    flex-wrap: wrap;

    .friend-item {
      border-radius: var(--border-radius-2);
      width: 280px;
      padding: 20px 10px;
      background-color: var(--bg-content-color);
      box-shadow: 1px 1px 3px rgba(0, 0, 0, 0.2);
      margin: 10px 10px;
      display: flex;
      align-items: center;
      position: relative;
      overflow: hidden;
      border: 1px solid #fff;

      &:hover {
        .friend-item-img {
          transform: scale(1.1);
        }
      }

      .friend-item-bg {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: -1;
        background-size: 1000% 1000%;
        background-position: center;
        filter: blur(80px);
      }

      .friend-item-img {
        width: 60px;
        height: 60px;
        transition: all 0.5s ease-in-out;
        position: relative;

        img {
          border-radius: 5px;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .status {
          position: absolute;
          top: -0px;
          right: -0px;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          transition: all 0.5s ease-in-out;
          border: 2px solid #dcf2f8;

          &.online {
            background-color: #00b050;
          }

          &.offline {
            background-color: #ccc;
          }
        }
      }

      .friend-info-wrap {
        flex: 1;
        margin-left: 20px;

        .friend-item-title {
          font-size: 16px;
          font-weight: bold;
          color: var(--text-color);
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 1;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .friend-item-content {
          font-size: 12px;
          line-height: 18px;
          font-weight: bold;
          margin-top: 10px;
          color: var(--text-color);
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    }
  }
}

// 移动端适配
.m-page-container-wrap {
  .friend-list-wrap {
    padding: 10px !important;

    .content-title {
      padding-left: 5px !important;
    }

    .friend-list {
      justify-content: space-between !important;

      .friend-item {
        width: 100% !important;
        margin: 10px 2px !important;
      }
    }
  }
}

.dark {
  .friend-item {
    border-color: var(--border-color) !important;
  }
}
</style>
