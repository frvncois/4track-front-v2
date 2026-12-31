<script setup lang="ts">
import { onMounted, onUnmounted, getCurrentInstance } from 'vue';
import { gsap } from 'gsap';

let animations: gsap.core.Tween[] = [];

onMounted(() => {
  const el = getCurrentInstance()?.vnode.el as SVGElement;
  if (!el) return;

  const reel1 = el.querySelector('#Group_33');
  const reel2 = el.querySelector('#Group_35');

  if (reel1) {
    const bbox1 = (reel1 as SVGGraphicsElement).getBBox();
    const cx1 = bbox1.x + bbox1.width / 2;
    const cy1 = bbox1.y + bbox1.height / 2;

    animations.push(
      gsap.to(reel1, {
        rotation: 360,
        duration: 8,
        repeat: -1,
        ease: 'none',
        svgOrigin: `${cx1} ${cy1}`,
      })
    );
  }

  if (reel2) {
    const bbox2 = (reel2 as SVGGraphicsElement).getBBox();
    const cx2 = bbox2.x + bbox2.width / 2;
    const cy2 = bbox2.y + bbox2.height / 2;

    animations.push(
      gsap.to(reel2, {
        rotation: 360,
        duration: 10,
        repeat: -1,
        ease: 'none',
        svgOrigin: `${cx2} ${cy2}`,
      })
    );
  }
});

onUnmounted(() => {
  animations.forEach((anim) => anim.kill());
  animations = [];
});
</script>

<template>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1558 1260" aria-label="Tape machine illustration" role="img">
    <g id="Group_36" data-name="Group 36" transform="translate(1524.003 3533.002)">
      <g id="Group_34" data-name="Group 34">
        <line id="Line_5" data-name="Line 5" y1="0.355" x2="170" transform="translate(-832.5 -3379.5)" fill="none" stroke="currentColor" stroke-width="2"/>
        <path id="Path_42" data-name="Path 42" d="M1332.638,252.2V719.086a105.757,105.757,0,0,1-105.759,105.759H157.423A105.759,105.759,0,0,1,51.664,719.086V256.92" transform="translate(-1437.26 -3111.665)" fill="none" stroke="currentColor" stroke-width="2"/>
        <circle id="Ellipse_54" data-name="Ellipse 54" cx="56.56" cy="56.56" r="56.56" transform="translate(-288.25 -2684.401)" fill="none" stroke="currentColor" stroke-width="2"/>
        <circle id="Ellipse_55" data-name="Ellipse 55" cx="27.193" cy="27.193" r="27.193" transform="translate(-1313.427 -2400.854)" fill="none" stroke="currentColor" stroke-width="2"/>
        <circle id="Ellipse_56" data-name="Ellipse 56" cx="27.193" cy="27.193" r="27.193" transform="translate(-1152.262 -2400.854)" fill="none" stroke="currentColor" stroke-width="2"/>
        <rect id="Rectangle_27" data-name="Rectangle 27" width="215.288" height="73.396" rx="3.994" transform="translate(-1313.163 -2504.284)" fill="none" stroke="currentColor" stroke-width="2"/>
        <circle id="Ellipse_57" data-name="Ellipse 57" cx="27.193" cy="27.193" r="27.193" transform="translate(-1005.581 -2400.854)" fill="none" stroke="currentColor" stroke-width="2"/>
        <circle id="Ellipse_58" data-name="Ellipse 58" cx="27.193" cy="27.193" r="27.193" transform="matrix(0.198, -0.98, 0.98, 0.198, -854.37, -2352.388)" fill="none" stroke="currentColor" stroke-width="2"/>
        <rect id="Rectangle_28" data-name="Rectangle 28" width="215.288" height="73.396" rx="3.994" transform="translate(-1005.581 -2504.284)" fill="none" stroke="currentColor" stroke-width="2"/>
        <circle id="Ellipse_59" data-name="Ellipse 59" cx="27.193" cy="27.193" r="27.193" transform="translate(-699.879 -2400.854)" fill="none" stroke="currentColor" stroke-width="2"/>
        <circle id="Ellipse_60" data-name="Ellipse 60" cx="27.193" cy="27.193" r="27.193" transform="translate(-537.099 -2400.854)" fill="none" stroke="currentColor" stroke-width="2"/>
        <rect id="Rectangle_29" data-name="Rectangle 29" width="215.288" height="73.396" rx="3.994" transform="translate(-698 -2504.284)" fill="none" stroke="currentColor" stroke-width="2"/>
        <circle id="Ellipse_61" data-name="Ellipse 61" cx="27.193" cy="27.193" r="27.193" transform="translate(-390.418 -2400.854)" fill="none" stroke="currentColor" stroke-width="2"/>
        <circle id="Ellipse_62" data-name="Ellipse 62" cx="27.193" cy="27.193" r="27.193" transform="translate(-227.637 -2400.854)" fill="none" stroke="currentColor" stroke-width="2"/>
        <rect id="Rectangle_30" data-name="Rectangle 30" width="215.288" height="73.396" rx="3.994" transform="translate(-390.418 -2504.284)" fill="none" stroke="currentColor" stroke-width="2"/>
        <circle id="Ellipse_63" data-name="Ellipse 63" cx="56.56" cy="56.56" r="56.56" transform="translate(-1055.81 -2707.47)" fill="none" stroke="currentColor" stroke-width="2"/>
        <path id="Rectangle_31" data-name="Rectangle 31" d="M7.6,0H326.547a7.6,7.6,0,0,1,7.6,7.6v97.914a7.6,7.6,0,0,1-7.6,7.6H7.6a7.6,7.6,0,0,1-7.6-7.6V7.6A7.6,7.6,0,0,1,7.6,0Z" transform="translate(-912.183 -2665.529)" fill="none" stroke="currentColor" stroke-width="2"/>
        <line id="Line_6" data-name="Line 6" x2="307.043" y2="216.016" transform="translate(-1334.5 -2817.91)" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"/>
        <line id="Line_7" data-name="Line 7" x1="100.447" y1="23.476" transform="translate(-1012.631 -2595.957)" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"/>
        <circle id="Ellipse_64" data-name="Ellipse 64" cx="56.56" cy="56.56" r="56.56" transform="translate(-548.035 -2708.225)" fill="none" stroke="currentColor" stroke-width="2"/>
        <line id="Line_8" data-name="Line 8" x1="300.769" y2="214.852" transform="translate(-463.269 -2817.5)" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"/>
        <line id="Line_9" data-name="Line 9" y1="23.211" x2="99.405" transform="translate(-577.5 -2596.711)" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"/>
        <circle id="Ellipse_65" data-name="Ellipse 65" cx="27.193" cy="27.193" r="27.193" transform="translate(-1313.427 -2611.413)" fill="none" stroke="currentColor" stroke-width="2"/>
        <circle id="Ellipse_66" data-name="Ellipse 66" cx="27.193" cy="27.193" r="27.193" transform="translate(-1313.427 -2692.684)" fill="none" stroke="currentColor" stroke-width="2"/>
      </g>
      <g ref="reel1" id="Group_33" data-name="Group 33">
        <path id="Path_43" data-name="Path 43" d="M437.267,20.657h101.9a21.252,21.252,0,0,1,21.039,24.229l-17.982,126.8A21.238,21.238,0,0,1,521.2,189.954H455.238A21.247,21.247,0,0,1,434.2,171.689L416.23,44.886A21.246,21.246,0,0,1,437.267,20.657Z" transform="translate(-846.516 -3491.157)" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="2"/>
        <path id="Path_44" data-name="Path 44" d="M672.079,138.105V240a21.244,21.244,0,0,1-24.221,21.037L521.045,243.07a21.256,21.256,0,0,1-18.262-21.037V156.077a21.251,21.251,0,0,1,18.262-21.034l126.814-17.974A21.247,21.247,0,0,1,672.079,138.105Z" transform="translate(-707.283 -3336.355)" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="2"/>
        <path id="Path_45" data-name="Path 45" d="M539.164,372.921h-101.9a21.248,21.248,0,0,1-21.037-24.229l17.974-126.8a21.245,21.245,0,0,1,21.037-18.265H521.2a21.241,21.241,0,0,1,21.029,18.265l17.982,126.8A21.255,21.255,0,0,1,539.164,372.921Z" transform="translate(-846.515 -3196.124)" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="2"/>
        <path id="Path_46" data-name="Path 46" d="M319.817,240v-101.9a21.246,21.246,0,0,1,24.229-21.037l126.8,17.971a21.247,21.247,0,0,1,18.265,21.037v65.956a21.247,21.247,0,0,1-18.265,21.037l-126.8,17.971A21.246,21.246,0,0,1,319.817,240Z" transform="translate(-1001.317 -3336.355)" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="2"/>
        <circle id="Ellipse_50" data-name="Ellipse 50" cx="383.382" cy="383.382" r="383.382" transform="translate(-743.5 -2765.745) rotate(-89.711)" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="2"/>
        <circle id="Ellipse_53" data-name="Ellipse 53" cx="105.981" cy="105.981" r="105.981" transform="translate(-464.5 -3253.5)" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="2"/>
      </g>
      <g transform="translate(-780)">
        <g ref="reel2" id="Group_35" data-name="Group 35">
          <path id="Path_43-2" data-name="Path 43" d="M437.267,20.657h101.9a21.252,21.252,0,0,1,21.039,24.229l-17.982,126.8A21.238,21.238,0,0,1,521.2,189.954H455.238A21.247,21.247,0,0,1,434.2,171.689L416.23,44.886A21.246,21.246,0,0,1,437.267,20.657Z" transform="translate(-846.516 -3491.157)" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="2"/>
          <path id="Path_44-2" data-name="Path 44" d="M672.079,138.105V240a21.244,21.244,0,0,1-24.221,21.037L521.045,243.07a21.256,21.256,0,0,1-18.262-21.037V156.077a21.251,21.251,0,0,1,18.262-21.034l126.814-17.974A21.247,21.247,0,0,1,672.079,138.105Z" transform="translate(-707.283 -3336.355)" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="2"/>
          <path id="Path_45-2" data-name="Path 45" d="M539.164,372.921h-101.9a21.248,21.248,0,0,1-21.037-24.229l17.974-126.8a21.245,21.245,0,0,1,21.037-18.265H521.2a21.241,21.241,0,0,1,21.029,18.265l17.982,126.8A21.255,21.255,0,0,1,539.164,372.921Z" transform="translate(-846.515 -3196.124)" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="2"/>
          <path id="Path_46-2" data-name="Path 46" d="M319.817,240v-101.9a21.246,21.246,0,0,1,24.229-21.037l126.8,17.971a21.247,21.247,0,0,1,18.265,21.037v65.956a21.247,21.247,0,0,1-18.265,21.037l-126.8,17.971A21.246,21.246,0,0,1,319.817,240Z" transform="translate(-1001.317 -3336.355)" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="2"/>
          <circle id="Ellipse_50-2" data-name="Ellipse 50" cx="383.382" cy="383.382" r="383.382" transform="translate(-743.5 -2765.745) rotate(-89.711)" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="2"/>
          <circle id="Ellipse_53-2" data-name="Ellipse 53" cx="105.981" cy="105.981" r="105.981" transform="translate(-464.5 -3253.5)" fill="none" stroke="currentColor" stroke-miterlimit="10" stroke-width="2"/>
        </g>
      </g>
    </g>
  </svg>
</template>

