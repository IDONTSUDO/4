import { observer } from "mobx-react-lite";
import { useStore } from "../../core/helper/use_store";
import { RecognitionStore } from "./recognition_store";
import { Page } from "../../core/ui/page/Page";
import { TextV2 } from "../../core/ui/text/text";
import { Accordion } from "../../core/ui/accordion/accordion";
import { ReactNode, useState } from "react";
import { Collapse } from "../../core/ui/collapse/collapse";
import { RecognitionTaskPath } from "../recognition_task/recognition_task";
export const RecognitionPath = "/recognition";

// import React, { useState, ReactNode } from 'react';

export const Recognition = observer(() => {
  const store = useStore(RecognitionStore);
  return (
    <>
      <Page
        pageStore={store}
        children={
          <>
            <div style={{ paddingTop: 50, marginLeft: 80 }}>
              <div style={{ display: "flex" }}>
                <TextV2
                  text={`Распознование кода  `}
                  style={{
                    fontWeight: 700,
                    fontSize: 26,
                  }}
                />
                <div style={{ width: 10 }} />
                <TextV2
                  text={store.getPercentAllTypesUsage()}
                  style={{
                    fontWeight: 700,
                    fontSize: 26,
                    color: "#8000ff",
                  }}
                />
              </div>
              <div style={{ height: 20 }} />
              <div
                style={{
                  display: "grid",
                }}
              >
                {store.recognitionModels.map((el) => (
                  <Collapse
                    title={
                      <>
                        <div style={{ display: "flex" }}>
                          <div>
                            <TextV2
                              text={el.name}
                              style={{
                                fontWeight: 500,
                                fontSize: 20,
                              }}
                            />
                            <div style={{ width: 5 }} />
                            <TextV2
                              text={
                                el.topics.length === 1
                                  ? "1 категория"
                                  : el.topics.length.toString() + " категории"
                              }
                              style={{
                                fontWeight: 500,
                                fontSize: 14,
                              }}
                            />
                          </div>
                          <div style={{ width: 5 }} />
                          <TextV2
                            text={el.getUsage()}
                            style={{
                              fontWeight: 700,
                              fontSize: 20,
                              color: "#8000ff",
                            }}
                          />
                        </div>
                        <div style={{ height: 5 }} />
                      </>
                    }
                    children={
                      <div style={{ backgroundColor: "rgb(28, 36, 52)" }}>
                        {el.topics.map((element) => {
                          return <div style={{ display: 'flex', color: element.didYouPassTheTest ? '#4d4d4d' : 'white', padding: 10, cursor: 'pointer' }}>

                            <div>{element.name}</div>
                            <div style={{ width: 10 }} />
                            <div style={{ textDecoration: 'underline' }} onClick={() => store.navigate?.(RecognitionTaskPath + String(element.id) + '/train')}>тренировка</div>
                            <div style={{ width: 10 }} />
                            <div style={{ textDecoration: 'underline' }} onClick={() => store.navigate?.(RecognitionTaskPath + String(element.id) + '/exam')}>экзамен</div>
                            <div style={{ width: 10 }} />
                          </div>
                        })}
                      </div>
                    }
                  />
                ))}
              </div>
            </div>
          </>
        }
      />
    </>
  );
});
