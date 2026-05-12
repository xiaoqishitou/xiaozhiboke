/*
 * @Description: ------------ fileDescription -----------
 * @Author: snows_l snows_l@163.com
 * @Date: 2024-08-07 22:07:34
 * @LastEditors: snows_l snows_l@163.com
 * @LastEditTime: 2025-11-11 09:31:54
 * @FilePath: \BLOG\src\utils\htmlPreview.js
 */

export const fetchResource = (url: string): Promise<string> => {
  return fetch(url).then(res => res.text());
};

export const importHtmls = async (html: string) => {
  const template = document.createElement('div');
  template.innerHTML = html;
  const scripts = template.querySelectorAll('script');
  const getExternalScripts = (): Promise<string[]> => {
    return Promise.all(
      Array.from(scripts).map(script => {
        const src = script.getAttribute('src');
        if (!src) {
          return Promise.resolve(script.innerHTML);
        } else {
          return fetchResource(src);
        }
      })
    );
  };

  async function execScripts(): Promise<any> {
    let scripts = await getExternalScripts();
    const module = { exports: {} };
    const exports = module.exports;
    scripts.forEach(script => {
      setTimeout(() => {
        const scriptElement = document.createElement('script');
        scriptElement.textContent = script;
        document.body.appendChild(scriptElement);
        document.body.removeChild(scriptElement);
      }, 0);
    });
    return module.exports;
  }

  return { template, getExternalScripts, execScripts };
};
