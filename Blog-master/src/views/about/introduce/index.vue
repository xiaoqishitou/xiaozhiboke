<!--
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-08-15 12:22:30
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-11-05 14:40:12
 * @FilePath: \BLOG\src\views\about\introduce\index.vue
-->
<template>
  <div class="page-wrap">
    <PageTopCover
      :moduleTitle="'我的简历'"
      :textIcon="'📄'"
      :coverImg="getOnlineImgUrl('126')"
      :isMobile="isMobi"
      :modulDesc="'欢迎👏来到我的博客，这里是我的简历！'"
      :isArticle="false"></PageTopCover>
    <div class="page-container-wrap" :class="{ 'm-page-container-wrap': isMobi }">
      <div class="max-width-wrap">
        <div class="page-content-inner">
          <div class="introduce-wrap">
            <div class="jian-content" v-loading="pdfParams.loading">
              <div class="opertion">
                <img
                  v-if="!isMobi"
                  class="print pointer kbn-custom"
                  data-tip="点击 「打印简历」！"
                  @click="printPdf"
                  style="width: 20px; height: 20px; margin: 0 5px"
                  src="@/assets/images/icon/icon-print.svg" />
                <a class="pdf-download pointer kbn-custom" data-tip="点击 「下载简历」！" :href="pdfUrl" target="_blank" rel="noopener noreferrer">
                  <img style="width: 20px; height: 20px; margin: 0 5px" src="@/assets/images/icon/icon-down.svg" />
                </a>
              </div>
              <div class="pdf-wrap kbn-custom" data-tip="这是我的 「简历」！">
                <canvas style="margin-top: 4px" class="pdf-viewer" v-for="i in pdfParams.pdfPageTotal" :key="i" :id="'pdf-render' + i"></canvas>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import useResize from '@/hooks/useResize';
import { useAppStore } from '@/store/app';
import { getOnlineImgUrl } from '@/utils/common';

import { onMounted, nextTick, reactive, ref } from 'vue';

const { isMobi } = useResize();
const store = useAppStore();

let pdfDoc: any = null;
const pdfUrl = import.meta.env.VITE_CURRENT_ENV === 'dev' ? import.meta.env.VITE_DEV_BASE_SERVER : `${store.projectConfig.bsServerUrl}/common/snows_l-online-introduce.pdf`;

interface IntroduceState {
  currentPageNumber: number;
  pdfScale: number;
  pdfPageTotal: number;
  loading: boolean;
}

const pdfParams = reactive<IntroduceState>({
  currentPageNumber: 1,
  pdfScale: 3.0,
  pdfPageTotal: 0,
  loading: false
});

// 这里必须使用异步去引用pdf文件，直接去import会报错，也不知道为什么
const loadFile = async () => {
  pdfParams.loading = true;
  try {
    let pdfjs = await import('pdfjs-dist/build/pdf');
    let pdfjsWorker = await import('pdfjs-dist/build/pdf.worker.entry');
    pdfjs.GlobalWorkerOptions.workerSrc = pdfjsWorker.workerSrc;
    const doc = await pdfjs.getDocument(pdfUrl).promise;
    pdfDoc = doc;
    pdfParams.pdfPageTotal = doc.numPages;

    // 加载pdf所有页
    for (let pageNum = 1; pageNum <= doc.numPages; pageNum++) {
      await getPdfPage(pageNum);
    }
    pdfParams.loading = false;
    nextTick(() => {
    });
  } catch (error) {
    console.error('加载PDF文件时出错:', error);
    pdfParams.loading = false;
  }
};

// 加载pdf的某一页
const getPdfPage = async (number: number): Promise<void> => {
  try {
    const page = await pdfDoc.getPage(number);
    const canvas = document.getElementById(`pdf-render${number}`) as HTMLCanvasElement;
    if (!canvas) {
      throw new Error(`Canvas with id 'pdf-render${number}' not found`);
    }
    const context = canvas.getContext('2d') as CanvasRenderingContext2D;
    if (!context) {
      throw new Error(`Context for canvas 'pdf-render${number}' not found`);
    }
    const dpr = window.devicePixelRatio || 1;
    const bsr =
      context.webkitBackingStorePixelRatio ||
      context.mozBackingStorePixelRatio ||
      context.msBackingStorePixelRatio ||
      context.oBackingStorePixelRatio ||
      context.backingStorePixelRatio ||
      1;
    const ratio = dpr / bsr;
    const viewport = page.getViewport({ scale: pdfParams.pdfScale }); // 获取窗口大小
    const canvasWidth = Math.floor(viewport.width * ratio);
    const canvasHeight = Math.floor(viewport.height * ratio);
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    canvas.style.width = '100%';
    canvas.style.height = '100%';

    const renderContext = {
      canvasContext: context,
      viewport: viewport,
      transform: [ratio, 0, 0, ratio, 0, 0]
    };

    // 进行渲染
    await page.render(renderContext).promise;
  } catch (error) {
    console.error(`加载PDF第${number}页时出错:`, error);
  }
};

// 打印pdf
const printPdf = () => {
  fetch(pdfUrl)
    .then(response => {
      if (!response.ok) {
        throw new Error(`Failed to fetch PDF: ${response.statusText}`);
      }
      return response.blob();
    })
    .then(pdfBlob => {
      // 创建一个新的Blob URL
      const blobUrl = URL.createObjectURL(pdfBlob);
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none'; // 确保iframe不可见
      iframe.setAttribute('id', 'printPDF');
      iframe.setAttribute('name', 'printPDF'); // 不可少
      iframe.style.border = 'no';
      iframe.style.pageBreakBefore = 'always'; // 打印保留分页
      iframe.src = blobUrl;
      document.body.appendChild(iframe);

      // 当iframe加载完成后移除URL引用，释放内存
      iframe.onload = () => {
        const contentWindow = iframe.contentWindow;
        if (contentWindow) {
          contentWindow.print();
        }
        URL.revokeObjectURL(blobUrl);
      };
    })
    .catch(error => {
      console.error('Error fetching PDF:', error);
    });
};

onMounted(async () => {
  await loadFile();
});
</script>

<style lang="scss" scoped>
.introduce-wrap {
  min-height: calc(100vh - 500px);
  .jian-content {
    min-height: calc(100vh - 500px);
    border-radius: var(--border-radius-2);
    position: relative;
    padding: 40px 0 0 0;
    .opertion {
      position: absolute;
      top: 10px;
      right: 5px;
      text-decoration: none;
    }
  }
}
.m-page-container-wrap {
  .introduce-wrap {
    min-height: calc(100vh - 500px);
    overflow: scroll;
    .jian-content {
      min-height: calc(100vh - 500px);
      padding: 40px 0 0 0;
    }
  }
}
</style>
